import { useRef, useEffect, useState, useCallback } from 'react';
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide, forceX, forceY } from 'd3-force';

export default function KnowledgeGraph({ nodes, links, onNodeClick }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const simRef = useRef(null);
  const nodesRef = useRef([]);
  const linksRef = useRef([]);
  const transformRef = useRef({ x: 0, y: 0, k: 1 });
  const hoveredRef = useRef(null);
  const draggingRef = useRef(null);
  const panRef = useRef(null);
  const rafRef = useRef(null);
  const sizeRef = useRef({ w: 800, h: 600 });
  const [hovered, setHovered] = useState(null);

  // Draw the graph on canvas
  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const { w, h } = sizeRef.current;
    const { x, y, k } = transformRef.current;
    const dpr = window.devicePixelRatio || 1;

    ctx.clearRect(0, 0, w * dpr, h * dpr);
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.translate(x, y);
    ctx.scale(k, k);

    const currentNodes = nodesRef.current;
    const currentLinks = linksRef.current;
    const hovId = hoveredRef.current;

    // Find connected nodes for highlight
    const connectedIds = new Set();
    if (hovId) {
      connectedIds.add(hovId);
      for (const l of currentLinks) {
        const sid = l.source.id || l.source;
        const tid = l.target.id || l.target;
        if (sid === hovId) connectedIds.add(tid);
        if (tid === hovId) connectedIds.add(sid);
      }
    }

    // Draw edges
    for (const l of currentLinks) {
      if (!l.source.x || !l.target.x) continue;
      const sid = l.source.id || l.source;
      const tid = l.target.id || l.target;
      const highlighted = hovId && (connectedIds.has(sid) && connectedIds.has(tid));
      const dimmed = hovId && !highlighted;

      ctx.beginPath();
      ctx.moveTo(l.source.x, l.source.y);
      ctx.lineTo(l.target.x, l.target.y);
      ctx.strokeStyle = highlighted ? 'rgba(100,100,100,0.6)' : dimmed ? 'rgba(200,210,220,0.15)' : 'rgba(180,190,210,0.35)';
      ctx.lineWidth = highlighted ? 1.5 / k : 0.5 / k;
      if (l.type === 'sequence') {
        ctx.setLineDash([4 / k, 3 / k]);
      } else {
        ctx.setLineDash([]);
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Draw nodes
    const baseR = 5 / Math.sqrt(k);
    for (const n of currentNodes) {
      if (n.x == null || n.y == null) continue;
      const isHov = n.id === hovId;
      const dimmed = hovId && !connectedIds.has(n.id);
      const r = isHov ? baseR * 1.6 : baseR;

      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = dimmed ? 'rgba(200,200,200,0.3)' : (n.courseColor || '#999');
      ctx.fill();

      if (isHov) {
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2 / k;
        ctx.stroke();
      }

      // Labels - only show when zoomed in enough or hovered
      if (k > 0.6 || isHov) {
        const fontSize = isHov ? 12 / k : Math.min(10 / k, 14);
        ctx.font = `${isHov ? 'bold ' : ''}${fontSize}px -apple-system, system-ui, sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = dimmed ? 'rgba(150,150,150,0.3)' : 'rgba(30,41,59,0.85)';
        const label = n.label.length > 20 ? n.label.slice(0, 20) + '...' : n.label;
        ctx.fillText(label, n.x, n.y - r - 4 / k);
      }
    }

    ctx.restore();
  }, []);

  // Animation loop
  const scheduleRedraw = useCallback(() => {
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      draw();
    });
  }, [draw]);

  // Resize canvas
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      const dpr = window.devicePixelRatio || 1;
      sizeRef.current = { w, h };
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
      }
      scheduleRedraw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    resize();
    return () => ro.disconnect();
  }, [scheduleRedraw]);

  // Initialize simulation
  useEffect(() => {
    if (!nodes.length) {
      nodesRef.current = [];
      linksRef.current = [];
      scheduleRedraw();
      return;
    }

    const nodesCopy = nodes.map(n => ({ ...n }));
    const linksCopy = links.map(l => ({ ...l }));
    nodesRef.current = nodesCopy;
    linksRef.current = linksCopy;

    if (simRef.current) simRef.current.stop();

    // Scale forces based on node count
    const n = nodesCopy.length;
    const charge = Math.max(-300, -50000 / n);

    const sim = forceSimulation(nodesCopy)
      .force('charge', forceManyBody().strength(charge))
      .force('center', forceCenter(0, 0))
      .force('x', forceX(0).strength(0.03))
      .force('y', forceY(0).strength(0.03))
      .force('link', forceLink(linksCopy).id(d => d.id).distance(120).strength(0.2))
      .force('collide', forceCollide().radius(25))
      .alphaDecay(0.02)
      .on('tick', () => {
        scheduleRedraw();
      })
      .on('end', () => {
        // Auto-fit when simulation settles
        autoFit();
      });

    simRef.current = sim;

    // Auto-fit after a short delay (don't wait for full convergence)
    setTimeout(() => autoFit(), 1500);

    return () => sim.stop();
  }, [nodes, links, scheduleRedraw]);

  // Auto-fit all nodes into view
  const autoFit = useCallback(() => {
    const currentNodes = nodesRef.current;
    if (!currentNodes.length) return;
    const { w, h } = sizeRef.current;

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const n of currentNodes) {
      if (n.x == null) continue;
      if (n.x < minX) minX = n.x;
      if (n.x > maxX) maxX = n.x;
      if (n.y < minY) minY = n.y;
      if (n.y > maxY) maxY = n.y;
    }

    const graphW = maxX - minX || 1;
    const graphH = maxY - minY || 1;
    const padding = 60;
    const scaleX = (w - padding * 2) / graphW;
    const scaleY = (h - padding * 2) / graphH;
    const k = Math.min(scaleX, scaleY, 2);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;

    transformRef.current = {
      x: w / 2 - cx * k,
      y: h / 2 - cy * k,
      k,
    };
    scheduleRedraw();
  }, [scheduleRedraw]);

  // Find node at canvas position
  const getNodeAt = useCallback((clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const { x, y, k } = transformRef.current;
    const gx = (clientX - rect.left - x) / k;
    const gy = (clientY - rect.top - y) / k;
    const hitR = 12 / k;

    let closest = null;
    let closestDist = hitR * hitR;
    for (const n of nodesRef.current) {
      if (n.x == null) continue;
      const dx = n.x - gx;
      const dy = n.y - gy;
      const d2 = dx * dx + dy * dy;
      if (d2 < closestDist) {
        closestDist = d2;
        closest = n;
      }
    }
    return closest;
  }, []);

  // Mouse handlers
  const handleMouseDown = useCallback((e) => {
    const node = getNodeAt(e.clientX, e.clientY);
    if (node) {
      draggingRef.current = node;
      node.fx = node.x;
      node.fy = node.y;
      if (simRef.current) simRef.current.alpha(0.3).restart();
    } else {
      panRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: transformRef.current.x,
        origY: transformRef.current.y,
      };
    }
  }, [getNodeAt]);

  const handleMouseMove = useCallback((e) => {
    if (draggingRef.current) {
      const canvas = canvasRef.current;
      const rect = canvas.getBoundingClientRect();
      const { x, y, k } = transformRef.current;
      draggingRef.current.fx = (e.clientX - rect.left - x) / k;
      draggingRef.current.fy = (e.clientY - rect.top - y) / k;
      if (simRef.current) simRef.current.alpha(0.3).restart();
      return;
    }

    if (panRef.current) {
      const p = panRef.current;
      transformRef.current = {
        ...transformRef.current,
        x: p.origX + (e.clientX - p.startX),
        y: p.origY + (e.clientY - p.startY),
      };
      scheduleRedraw();
      return;
    }

    // Hover detection
    const node = getNodeAt(e.clientX, e.clientY);
    const newId = node ? node.id : null;
    if (newId !== hoveredRef.current) {
      hoveredRef.current = newId;
      setHovered(node);
      scheduleRedraw();
      const canvas = canvasRef.current;
      if (canvas) canvas.style.cursor = node ? 'pointer' : 'grab';
    }
  }, [getNodeAt, scheduleRedraw]);

  const handleMouseUp = useCallback(() => {
    if (draggingRef.current) {
      draggingRef.current.fx = null;
      draggingRef.current.fy = null;
      draggingRef.current = null;
    }
    panRef.current = null;
  }, []);

  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
    const t = transformRef.current;
    const newK = Math.max(0.05, Math.min(8, t.k * scaleFactor));
    const rect = canvasRef.current.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;
    transformRef.current = {
      k: newK,
      x: mx - (mx - t.x) * (newK / t.k),
      y: my - (my - t.y) * (newK / t.k),
    };
    scheduleRedraw();
  }, [scheduleRedraw]);

  const handleDblClick = useCallback(() => {
    autoFit();
  }, [autoFit]);

  // Attach wheel listener
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.addEventListener('wheel', handleWheel, { passive: false });
    return () => canvas.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  // Click to navigate
  const handleClick = useCallback((e) => {
    // Only fire click if we didn't drag
    if (panRef.current) return;
    const node = getNodeAt(e.clientX, e.clientY);
    if (node && onNodeClick) onNodeClick(node);
  }, [getNodeAt, onNodeClick]);

  return (
    <div className="knowledge-graph" ref={containerRef}>
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onDoubleClick={handleDblClick}
        onClick={handleClick}
        style={{ cursor: 'grab', display: 'block' }}
      />
      {/* Tooltip */}
      {hovered && (
        <div className="graph-tooltip">
          <strong>{hovered.fullLabel || hovered.label}</strong>
          <div className="tooltip-course" style={{ color: hovered.courseColor }}>
            {hovered.course}
          </div>
          {hovered.lectures && hovered.lectures.length > 0 && (
            <div className="tooltip-lectures">
              Lectures: {hovered.lectures.map(l => l.replace('lecture-', 'L')).join(', ')}
            </div>
          )}
          <div className="tooltip-hint">Click to open · Double-click to reset view</div>
        </div>
      )}
    </div>
  );
}

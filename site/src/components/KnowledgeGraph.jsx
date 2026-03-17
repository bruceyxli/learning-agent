import { useRef, useEffect, useState, useCallback } from 'react';
import { forceSimulation, forceLink, forceManyBody, forceCenter, forceCollide } from 'd3-force';

export default function KnowledgeGraph({ nodes, links, onNodeClick }) {
  const svgRef = useRef(null);
  const [simNodes, setSimNodes] = useState([]);
  const [simLinks, setSimLinks] = useState([]);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 1 });
  const [dragging, setDragging] = useState(null);
  const [panning, setPanning] = useState(false);
  const [panStart, setPanStart] = useState(null);
  const simulationRef = useRef(null);
  const containerRef = useRef(null);

  // Initialize simulation when nodes/links change
  useEffect(() => {
    if (!nodes.length) {
      setSimNodes([]);
      setSimLinks([]);
      return;
    }

    // Deep clone to avoid mutating props
    const nodesCopy = nodes.map(n => ({ ...n }));
    const linksCopy = links.map(l => ({ ...l }));

    const width = 800;
    const height = 600;

    // Stop previous simulation
    if (simulationRef.current) simulationRef.current.stop();

    const sim = forceSimulation(nodesCopy)
      .force('charge', forceManyBody().strength(-120))
      .force('center', forceCenter(width / 2, height / 2))
      .force('link', forceLink(linksCopy).id(d => d.id).distance(100))
      .force('collide', forceCollide().radius(35))
      .alpha(1)
      .on('tick', () => {
        setSimNodes([...nodesCopy]);
        setSimLinks([...linksCopy]);
      });

    simulationRef.current = sim;

    return () => sim.stop();
  }, [nodes, links]);

  // Handle zoom
  const handleWheel = useCallback((e) => {
    e.preventDefault();
    const scaleFactor = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(t => {
      const newK = Math.max(0.1, Math.min(5, t.k * scaleFactor));
      // Zoom towards cursor
      const rect = svgRef.current.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      return {
        k: newK,
        x: mx - (mx - t.x) * (newK / t.k),
        y: my - (my - t.y) * (newK / t.k),
      };
    });
  }, []);

  // Pan handlers
  const handleMouseDown = useCallback((e) => {
    if (e.target === svgRef.current || e.target.tagName === 'line') {
      setPanning(true);
      setPanStart({ x: e.clientX - transform.x, y: e.clientY - transform.y });
    }
  }, [transform]);

  const handleMouseMove = useCallback((e) => {
    if (panning && panStart) {
      setTransform(t => ({ ...t, x: e.clientX - panStart.x, y: e.clientY - panStart.y }));
    }
    if (dragging && simulationRef.current) {
      const rect = svgRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - transform.x) / transform.k;
      const y = (e.clientY - rect.top - transform.y) / transform.k;
      dragging.fx = x;
      dragging.fy = y;
      simulationRef.current.alpha(0.3).restart();
    }
  }, [panning, panStart, dragging, transform]);

  const handleMouseUp = useCallback(() => {
    setPanning(false);
    setPanStart(null);
    if (dragging) {
      dragging.fx = null;
      dragging.fy = null;
      setDragging(null);
    }
  }, [dragging]);

  // Attach wheel listener with passive: false
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.addEventListener('wheel', handleWheel, { passive: false });
    return () => svg.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  return (
    <div className="knowledge-graph" ref={containerRef}>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: panning ? 'grabbing' : 'grab' }}
      >
        <g transform={`translate(${transform.x},${transform.y}) scale(${transform.k})`}>
          {/* Edges */}
          {simLinks.map((link, i) => (
            <line
              key={i}
              x1={link.source.x}
              y1={link.source.y}
              x2={link.target.x}
              y2={link.target.y}
              className={`graph-edge ${link.type === 'sequence' ? 'edge-sequence' : ''}`}
            />
          ))}
          {/* Nodes */}
          {simNodes.map(node => {
            const isHovered = hoveredNode === node.id;
            const isConnected = hoveredNode && simLinks.some(
              l => (l.source.id === hoveredNode && l.target.id === node.id) ||
                   (l.target.id === hoveredNode && l.source.id === node.id)
            );
            const dimmed = hoveredNode && !isHovered && !isConnected;

            return (
              <g
                key={node.id}
                className={`graph-node ${dimmed ? 'dimmed' : ''}`}
                transform={`translate(${node.x},${node.y})`}
                onMouseEnter={() => setHoveredNode(node.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  setDragging(node);
                }}
                onClick={() => onNodeClick && onNodeClick(node)}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  r={isHovered ? 10 : 7}
                  fill={node.courseColor || '#999'}
                  stroke={isHovered ? '#fff' : 'none'}
                  strokeWidth={2}
                />
                <text
                  dy={-12}
                  textAnchor="middle"
                  className="node-label"
                  fontSize={isHovered ? 12 : 10}
                  fontWeight={isHovered ? 700 : 400}
                >
                  {node.label.length > 25 ? node.label.slice(0, 25) + '...' : node.label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Tooltip */}
      {hoveredNode && (() => {
        const node = simNodes.find(n => n.id === hoveredNode);
        if (!node) return null;
        return (
          <div className="graph-tooltip">
            <strong>{node.fullLabel || node.label}</strong>
            <div className="tooltip-course">{node.course}</div>
            {node.lectures && node.lectures.length > 0 && (
              <div className="tooltip-lectures">
                Lectures: {node.lectures.map(l => l.replace('lecture-', 'L')).join(', ')}
              </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}

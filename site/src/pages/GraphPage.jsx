import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import KnowledgeGraph from '../components/KnowledgeGraph';

const COURSE_COLORS = {
  CS164: '#10b981',
  CS186: '#3b82f6',
  Neuroscience61: '#8b5cf6',
};

export default function GraphPage() {
  const navigate = useNavigate();
  const [graphData, setGraphData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('./data/graph.json')
      .then(r => r.json())
      .then(data => {
        setGraphData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading knowledge graph...</div>;
  if (!graphData) return <div className="loading">Failed to load graph data</div>;

  // Filter nodes by course
  let filteredNodes = graphData.nodes;
  if (filter !== 'all') {
    filteredNodes = graphData.nodes.filter(n => n.course === filter);
  }

  // Filter by search
  if (search) {
    const q = search.toLowerCase();
    filteredNodes = filteredNodes.filter(n =>
      n.label.toLowerCase().includes(q) || n.fullLabel.toLowerCase().includes(q)
    );
  }

  const nodeIds = new Set(filteredNodes.map(n => n.id));
  const filteredLinks = graphData.links.filter(
    l => nodeIds.has(l.source) && nodeIds.has(l.target)
  );

  const handleNodeClick = (node) => {
    if (node.lectures && node.lectures.length > 0) {
      navigate(`/course/${node.course}/${node.lectures[0]}`);
    }
  };

  return (
    <div className="graph-page">
      <div className="graph-controls">
        <div className="graph-filters">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {Object.entries(COURSE_COLORS).map(([id, color]) => (
            <button
              key={id}
              className={`filter-btn ${filter === id ? 'active' : ''}`}
              style={{ '--btn-color': color }}
              onClick={() => setFilter(id)}
            >
              {id}
            </button>
          ))}
        </div>
        <input
          type="text"
          className="graph-search"
          placeholder="Search concepts..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <div className="graph-stats">
          {filteredNodes.length} nodes · {filteredLinks.length} connections
        </div>
      </div>
      <KnowledgeGraph
        nodes={filteredNodes}
        links={filteredLinks}
        onNodeClick={handleNodeClick}
      />
    </div>
  );
}

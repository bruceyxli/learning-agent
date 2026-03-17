import { Routes, Route, Link, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import GraphPage from './pages/GraphPage';

export default function App() {
  const location = useLocation();
  const isGraph = location.pathname === '/graph';

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="app-logo">
          <span className="app-logo-icon">📚</span>
          <span className="app-logo-text">Learning Notes</span>
        </Link>
        <nav className="app-nav">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
            Home
          </Link>
          <Link to="/graph" className={isGraph ? 'active' : ''}>
            Knowledge Graph
          </Link>
        </nav>
      </header>
      <main className={isGraph ? 'main-full' : 'main-content'}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/course/:courseId" element={<CoursePage />} />
          <Route path="/course/:courseId/:lectureSlug" element={<CoursePage />} />
          <Route path="/graph" element={<GraphPage />} />
        </Routes>
      </main>
    </div>
  );
}

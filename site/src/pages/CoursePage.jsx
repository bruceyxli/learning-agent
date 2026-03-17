import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import MarkdownRenderer from '../components/MarkdownRenderer';

export default function CoursePage() {
  const { courseId, lectureSlug } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [markdown, setMarkdown] = useState('');
  const [loading, setLoading] = useState(true);
  const [mdLoading, setMdLoading] = useState(false);
  const bannerRef = useRef(null);

  // Fetch course data
  useEffect(() => {
    fetch('./data/courses.json')
      .then(r => r.json())
      .then(data => {
        const c = data.courses.find(c => c.id === courseId);
        setCourse(c);
        setLoading(false);
        // Navigate to first lecture if none specified
        if (c && !lectureSlug && c.lectures.length > 0) {
          navigate(`/course/${courseId}/${c.lectures[0].id}`, { replace: true });
        }
      })
      .catch(() => setLoading(false));
  }, [courseId]);

  // Fetch markdown when lecture changes
  useEffect(() => {
    if (!lectureSlug || !course) return;
    setMdLoading(true);
    fetch(`./data/${courseId}/lectures/${lectureSlug}.md`)
      .then(r => {
        if (!r.ok) throw new Error('Not found');
        return r.text();
      })
      .then(text => {
        setMarkdown(text);
        setMdLoading(false);
        // Scroll to top of content
        window.scrollTo({ top: 0 });
      })
      .catch(() => {
        setMarkdown('# Note not found\n\nThis lecture note could not be loaded.');
        setMdLoading(false);
      });
  }, [lectureSlug, course, courseId]);

  // Scroll active pill into view
  useEffect(() => {
    if (!bannerRef.current || !lectureSlug) return;
    const active = bannerRef.current.querySelector('.lecture-pill.active');
    if (active) {
      active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [lectureSlug]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!course) return <div className="loading">Course not found</div>;

  const currentLecture = course.lectures.find(l => l.id === lectureSlug);
  const currentIndex = course.lectures.findIndex(l => l.id === lectureSlug);
  const prevLecture = currentIndex > 0 ? course.lectures[currentIndex - 1] : null;
  const nextLecture = currentIndex < course.lectures.length - 1 ? course.lectures[currentIndex + 1] : null;

  return (
    <div className="course-page" style={{ '--course-color': course.color }}>
      {/* Course header */}
      <div className="course-header">
        <Link to="/" className="back-link">← All Courses</Link>
        <h1>
          <span className="course-header-icon">{course.icon}</span>
          {course.id}: {course.name}
        </h1>
      </div>

      {/* Lecture banner */}
      <div className="lecture-banner" ref={bannerRef}>
        <button
          className="lecture-nav-btn"
          disabled={!prevLecture}
          onClick={() => prevLecture && navigate(`/course/${courseId}/${prevLecture.id}`)}
        >
          ←
        </button>
        <div className="lecture-pills">
          {course.lectures.map(l => (
            <Link
              key={l.id}
              to={`/course/${courseId}/${l.id}`}
              className={`lecture-pill ${l.id === lectureSlug ? 'active' : ''} status-${l.status}`}
              title={`Lecture ${l.number}: ${l.title}`}
            >
              <span className="pill-number">{l.number}</span>
              <span className="pill-title">{l.title}</span>
            </Link>
          ))}
        </div>
        <button
          className="lecture-nav-btn"
          disabled={!nextLecture}
          onClick={() => nextLecture && navigate(`/course/${courseId}/${nextLecture.id}`)}
        >
          →
        </button>
      </div>

      {/* Lecture content */}
      <div className="lecture-content">
        {currentLecture && (
          <div className="lecture-meta">
            <span className="meta-difficulty">
              {'⭐'.repeat(currentLecture.difficulty)}
            </span>
            {currentLecture.date && <span className="meta-date">{currentLecture.date}</span>}
            <span className={`meta-status status-${currentLecture.status}`}>
              {currentLecture.status === 'completed' ? '✅ Completed' :
               currentLecture.status === 'in_progress' ? '📝 In Progress' :
               currentLecture.status === 'needs_review' ? '🔄 Needs Review' : ''}
            </span>
          </div>
        )}
        {mdLoading ? (
          <div className="loading">Loading lecture notes...</div>
        ) : (
          <MarkdownRenderer content={markdown} basePath={`./data/${courseId}`} />
        )}
      </div>

      {/* Bottom navigation */}
      <div className="lecture-bottom-nav">
        {prevLecture ? (
          <Link to={`/course/${courseId}/${prevLecture.id}`} className="bottom-nav-link prev">
            ← Lecture {prevLecture.number}: {prevLecture.title}
          </Link>
        ) : <div />}
        {nextLecture ? (
          <Link to={`/course/${courseId}/${nextLecture.id}`} className="bottom-nav-link next">
            Lecture {nextLecture.number}: {nextLecture.title} →
          </Link>
        ) : <div />}
      </div>
    </div>
  );
}

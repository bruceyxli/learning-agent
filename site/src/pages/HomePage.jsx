import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function HomePage() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('./data/courses.json')
      .then(r => r.json())
      .then(data => {
        setCourses(data.courses);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>My Learning Notes</h1>
        <p>Browse lecture notes, quizzes, and explore the knowledge graph</p>
      </div>
      <div className="course-grid">
        {courses.map(course => (
          <Link
            key={course.id}
            to={`/course/${course.id}`}
            className="course-card"
            style={{ '--course-color': course.color }}
          >
            <div className="course-card-icon">{course.icon}</div>
            <div className="course-card-body">
              <h2 className="course-card-id">{course.id}</h2>
              <p className="course-card-name">{course.name}</p>
              <div className="course-card-stats">
                <span>{course.lectureCount} lectures</span>
                <span className="course-card-progress">
                  {course.completedCount}/{course.lectureCount} completed
                </span>
              </div>
              <div className="course-card-bar">
                <div
                  className="course-card-bar-fill"
                  style={{
                    width: `${(course.completedCount / course.lectureCount) * 100}%`,
                  }}
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

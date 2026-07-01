import { courses } from '../data/courses';
import CourseCard from './CourseCard';

export default function CoursesSection() {
  return (
    <section className="courses-section">
      <div className="courses-header">
        <div>
          <div className="section-eyebrow">// Courses</div>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Courses Offered by Duxes Academy
          </h2>
        </div>
        <a
          href="https://duxesacademy.com/webinar"
          className="btn-ghost"
          target="_blank"
          rel="noopener noreferrer"
        >
          See All Programs ↗
        </a>
      </div>

      <div className="courses-grid">
        {courses.map((course) => (
          <CourseCard course={course} key={course.id} />
        ))}
      </div>
    </section>
  );
}

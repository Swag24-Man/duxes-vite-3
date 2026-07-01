import { Link } from 'react-router-dom';
import { Course } from '../types/course';

export default function CourseCard({ course }: { course: Course }) {
  return (
    <div className="course-card reveal">
      <div className="course-img-wrap">
        <img src={course.image} alt={course.imageAlt} loading="lazy" />
        <div className="course-img-overlay" />
        <div className="course-img-badge">
          <div className="ci-dot" />
          <div className="ci-tag">{course.category}</div>
        </div>
      </div>
      <div className="course-body">
        <div className="course-tag">{course.category}</div>
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        {course.startDate && (
          <div className="course-meta">
            <div className="meta-item">
              <span className="meta-icon">📅</span> {course.startDate}
            </div>
          </div>
        )}
        <div className="course-rating">
          <span className="course-stars">★★★★★</span>
          <span>
            {course.rating.toFixed(1)} · {course.reviews.toLocaleString()} reviews
          </span>
        </div>
      </div>
      <div className="course-footer">
        <div className="course-price">
          <span className="slash">Offer</span> ₹{course.offerPrice.toLocaleString()}
          <del>₹{course.originalPrice.toLocaleString()}</del>
        </div>
        <div className="course-actions">
          <Link to={course.learnMoreUrl} className="learn-btn">
            Learn More
          </Link>
          {/* Register -> internal checkout placeholder page, payment wired up later */}
          <Link to={`/checkout/${course.id}`} className="enroll-btn">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}

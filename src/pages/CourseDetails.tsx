import { useParams, Link } from 'react-router-dom';
import { getCourseBySlug } from '../data/courses';

const CONTACT_URL = 'https://duxesacademy.com/contact';

export default function CourseDetails() {
  const { slug } = useParams<{ slug: string }>();
  const course = slug ? getCourseBySlug(slug) : undefined;

  if (!course) {
    return (
      <div className="course-detail-page">
        <section className="page-hero">
          <div className="page-hero-grid" />
          <div className="course-not-found">
            <h1>Course Not Found</h1>
            <p>
              We couldn't find the course you're looking for. It may have
              been renamed or moved.
            </p>
            <Link to="/courses" className="btn-primary">
              Browse All Courses
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="course-detail-page">
      {/* ── COURSE HERO ── */}
      <section className="page-hero course-detail-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">{course.category}</div>
        <h1>{course.title}</h1>
        <p className="course-detail-subtitle">{course.shortDescription}</p>

        <div className="course-detail-badges">
          <span className="course-detail-badge">⏱ {course.duration}</span>
          <span className="course-detail-badge">📆 {course.weeklyCommitment}</span>
          <span className="course-detail-badge">📈 {course.level}</span>
          <span className="course-detail-badge">🛠 Project-Driven Learning</span>
          <span className="course-detail-badge">🎓 Certificate Included</span>
        </div>

        <div className="course-detail-price">
          <span className="price-now">₹{course.offerPrice.toLocaleString()}</span>
          <span className="price-was">₹{course.originalPrice.toLocaleString()}</span>
        </div>

        <div className="hero-actions">
          <a
            href={course.registerUrl}
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Register Now ↗
          </a>
          <a
            href={CONTACT_URL}
            className="btn-ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* ── COURSE OVERVIEW CARDS ── */}
      <section className="section">
        <div className="section-eyebrow">// Course Overview</div>
        <h2 className="section-title">At a glance</h2>

        <div className="course-meta-grid">
          <div className="course-meta-card">
            <div className="course-meta-icon">⏱</div>
            <div className="course-meta-label">Duration</div>
            <div className="course-meta-value">{course.duration}</div>
          </div>
          <div className="course-meta-card">
            <div className="course-meta-icon">📈</div>
            <div className="course-meta-label">Level</div>
            <div className="course-meta-value">{course.level}</div>
          </div>
          <div className="course-meta-card">
            <div className="course-meta-icon">💻</div>
            <div className="course-meta-label">Mode</div>
            <div className="course-meta-value">{course.mode}</div>
          </div>
          <div className="course-meta-card">
            <div className="course-meta-icon">🧰</div>
            <div className="course-meta-label">Focus</div>
            <div className="course-meta-value">{course.category}</div>
          </div>
          <div className="course-meta-card">
            <div className="course-meta-icon">🎓</div>
            <div className="course-meta-label">Certification</div>
            <div className="course-meta-value">On Completion</div>
          </div>
        </div>
      </section>

      {/* ── ABOUT / AUDIENCE / PREREQUISITES ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// About This Course</div>
          <h3>What you'll actually be doing</h3>
          <p>{course.about}</p>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Target Audience</div>
          <h3>Who this course is for</h3>
          <ul className="course-info-list">
            {course.targetAudience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Prerequisites</div>
          <h3>What you should know before joining</h3>
          <ul className="course-info-list">
            {course.prerequisites.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── LEARNING OUTCOMES ── */}
      <section className="section">
        <div className="section-eyebrow">// Learning Outcomes</div>
        <h2 className="section-title">What you'll be able to do</h2>

        <div className="outcome-grid">
          {course.learningOutcomes.map((outcome) => (
            <div className="outcome-card" key={outcome}>
              <div className="outcome-check">✓</div>
              <p>{outcome}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MODULES ── */}
      <section className="section">
        <div className="section-eyebrow">// Curriculum</div>
        <h2 className="section-title">Course modules</h2>

        <div className="course-module-grid">
          {course.modules.map((mod) => (
            <div className="course-module-card" key={mod.number}>
              <div className="course-module-num">{String(mod.number).padStart(2, '0')}</div>
              <h4>{mod.title}</h4>
              <p>{mod.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LABS/CAPSTONE, TOOLS, ASSESSMENT ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// Labs & Capstone</div>
          <h3>What you'll build</h3>
          <p>{course.labsCapstone}</p>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Suggested Hardware & Tools</div>
          <h3>What you'll work with</h3>
          <div className="course-tool-badges">
            {course.suggestedHardwareTools.map((tool) => (
              <span className="course-tool-card" key={tool}>
                <span className="tool-dot" />
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Assessment & Certification</div>
          <h3>How you're evaluated</h3>
          <p>{course.assessmentCertification}</p>
        </div>
      </section>

      {/* ── REGISTRATION CTA ── */}
      <section className="cta-section">
        <div className="cta-glow-left" />
        <div className="cta-glow-right" />
        <div className="cta-card">
          <div className="cta-tag">{course.title}</div>
          <h2>{course.ctaTitle}</h2>
          <p>{course.ctaDescription}</p>
          <div className="cta-actions">
            <a
              href={course.registerUrl}
              className="btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Register Now ↗
            </a>
            <a
              href={CONTACT_URL}
              className="btn-ghost"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

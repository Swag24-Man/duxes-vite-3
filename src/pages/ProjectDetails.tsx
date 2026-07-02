import { useParams, Link } from 'react-router-dom';
import { getProjectBySlug } from '../data/projects';

const CONTACT_URL = 'https://duxesacademy.com/contact';

export default function ProjectDetails() {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) {
    return (
      <div className="project-detail-page">
        <section className="page-hero">
          <div className="page-hero-grid" />
          <div className="course-not-found">
            <h1>Project Not Found</h1>
            <p>
              We couldn't find the project you're looking for. It may have
              been renamed or moved.
            </p>
            <Link to="/projects" className="btn-primary">
              Back to Projects
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="project-detail-page">
      {/* ── 1. PROJECT HERO ── */}
      <section className="page-hero project-detail-hero">
        <div className="page-hero-grid" />
        <div className="course-detail-badges">
          <span className="course-detail-badge">{project.status}</span>
          <span className="course-detail-badge">{project.category}</span>
        </div>
        <h1>{project.title}</h1>
        <p className="course-detail-subtitle">{project.shortDescription}</p>

        <div className="hero-actions">
          <Link to="/projects" className="btn-ghost">
            ← Back to Projects
          </Link>
          <a
            href={CONTACT_URL}
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get in Touch
          </a>
        </div>
      </section>

      {/* ── 2. OVERVIEW / 3. PROBLEM STATEMENT / 4. SOLUTION ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// Project Overview</div>
          <h3>What this project does</h3>
          <p>{project.overview}</p>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Problem Statement</div>
          <h3>The real-world problem</h3>
          <p>{project.problemStatement}</p>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Solution Approach</div>
          <h3>How it's solved</h3>
          <p>{project.solution}</p>
        </div>
      </section>

      {/* ── 5. KEY FEATURES ── */}
      <section className="section">
        <div className="section-eyebrow">// Key Features</div>
        <h2 className="section-title">What's built</h2>

        <div className="outcome-grid">
          {project.keyFeatures.map((feature) => (
            <div className="outcome-card" key={feature}>
              <div className="outcome-check">✓</div>
              <p>{feature}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── 6. TECHNOLOGIES / 7. HARDWARE / 8. SOFTWARE ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// Technologies Used</div>
          <h3>Tech stack</h3>
          <div className="course-tool-badges">
            {project.technologiesUsed.map((tech) => (
              <span className="course-tool-card" key={tech}>
                <span className="tool-dot" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Hardware Used</div>
          <h3>Physical build</h3>
          <div className="course-tool-badges">
            {project.hardwareUsed.map((hw) => (
              <span className="course-tool-card" key={hw}>
                <span className="tool-dot" />
                {hw}
              </span>
            ))}
          </div>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Software / Firmware Used</div>
          <h3>Tooling</h3>
          <div className="course-tool-badges">
            {project.softwareUsed.map((sw) => (
              <span className="course-tool-card" key={sw}>
                <span className="tool-dot" />
                {sw}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── 9. DEVELOPMENT STAGE / 10. LEARNING VALUE ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// Development Stage</div>
          <h3>Current status</h3>
          <div className="course-detail-badges" style={{ justifyContent: 'flex-start', margin: 0 }}>
            <span className="course-detail-badge">{project.developmentStage}</span>
          </div>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Learning Value</div>
          <h3>What students gain from building this</h3>
          <p>{project.learningValue}</p>
        </div>
      </section>

      {/* ── 11. USE CASES / 12. FUTURE SCOPE ── */}
      <section className="section">
        <div className="course-info-block">
          <div className="section-eyebrow">// Real-World Use Cases</div>
          <h3>Where this applies</h3>
          <ul className="course-info-list">
            {project.useCases.map((useCase) => (
              <li key={useCase}>{useCase}</li>
            ))}
          </ul>
        </div>

        <div className="course-info-block">
          <div className="section-eyebrow">// Future Scope</div>
          <h3>What's next</h3>
          <ul className="course-info-list">
            {project.futureScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── 13. CTA ── */}
      <section className="cta-section">
        <div className="cta-glow-left" />
        <div className="cta-glow-right" />
        <div className="cta-card">
          <div className="cta-tag">{project.category}</div>
          <h2>Want to Build Projects Like This?</h2>
          <p>
            Join Duxes Academy and work on real embedded systems projects
            with mentor guidance, live hardware, and industry-focused
            workflows.
          </p>
          <div className="cta-actions">
            <Link to="/courses" className="btn-primary">
              Explore Courses
            </Link>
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

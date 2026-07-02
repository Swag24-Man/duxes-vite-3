// Corresponds to the "── LIVE PROJECTS ──" section (.projects-section) in
// the original HTML — project cards sourced from the live Duxes Academy
// "Ongoing Projects by Duxes Learners" listing (src/data/projects.ts).
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';

// Maps a project's status text to the existing .proj-status-dot colour
// variants already defined in globals.css (default green / amber / blue).
function statusDotClass(status: string): string {
  const s = status.toLowerCase();
  if (s.includes('testing') || s.includes('in progress')) return 'amber';
  if (s.includes('prototype')) return 'blue';
  return ''; // Completed -> default green
}

export default function EngineersSection() {
  return (
    <section className="projects-section">
      <div className="projects-header">
        <div>
          <div className="live-pill">
            <div className="live-pill-dot" /> Ongoing Projects by Duxes Learners
          </div>
          <div className="section-eyebrow">// What We're Building</div>
          <h2 className="section-title" style={{ marginBottom: 0 }}>
            Real products.
            <br />
            Real engineers. <span className="rose">Right now.</span>
          </h2>
        </div>
        <p style={{ maxWidth: 320, fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.7 }}>
          These aren't exercises. Every project here is being actively
          developed by students inside the Duxes Virtual Lab — treated as an
          employee sprint, not an assignment.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((p) => (
          <div className="proj-card reveal" key={p.slug}>
            {/* Card body links through to the full project details page */}
            <Link to={`/projects/${p.slug}`} className="proj-card-link">
              <div className="proj-img">
                <img src={p.image} alt={p.title} loading="lazy" />
                <div className="proj-img-overlay" />
                <div className="proj-status">
                  <div className={`proj-status-dot${statusDotClass(p.status) ? ' ' + statusDotClass(p.status) : ''}`} />{' '}
                  {p.status}
                </div>
                <div className="proj-stack">
                  {p.technologiesUsed.slice(0, 4).map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className="proj-body">
                <div className="proj-track">// {p.category}</div>
                <h3>{p.title}</h3>
                <p>{p.shortDescription}</p>
              </div>
            </Link>
            <div className="proj-footer">
              <span className="proj-team-label">{p.developmentStage}</span>
              <Link to={`/projects/${p.slug}`} className="proj-github">
                View Details →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Corresponds to the "── LIVE PROJECTS ──" section (.projects-section) in
// the original HTML — the 6 project cards (Frost Aura + 5 more).
import { projects } from '../data/projects';

export default function EngineersSection() {
  return (
    <section className="projects-section">
      <div className="projects-header">
        <div>
          <div className="live-pill">
            <div className="live-pill-dot" /> Live Projects — Cohort 2026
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
          <div className={`proj-card${p.featured ? ' featured' : ''} reveal`} key={p.title}>
            <div className="proj-img">
              <img src={p.image} alt={p.imageAlt} loading="lazy" />
              <div className="proj-img-overlay" />
              <div className="proj-status">
                <div className={`proj-status-dot${p.statusDotClass ? ' ' + p.statusDotClass : ''}`} />{' '}
                {p.statusText}
              </div>
              <div className="proj-stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="proj-body">
              <div className="proj-track">{p.track}</div>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
            </div>
            <div className="proj-footer">
              <div className="proj-team">
                <div className="proj-avatars">
                  {p.avatars.map((a, i) => (
                    <div className="pa" key={i}>
                      <img src={a} alt="dev" />
                    </div>
                  ))}
                </div>
                <span className="proj-team-label">{p.teamLabel}</span>
              </div>
              <a href={p.githubUrl} className="proj-github" target="_blank" rel="noopener noreferrer">
                {p.githubLabel}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

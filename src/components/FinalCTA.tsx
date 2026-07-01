// Corresponds to the "── CTA ──" section (.cta-section) right before the
// footer in the original HTML.
import { Link } from 'react-router-dom';

export default function FinalCTA() {
  return (
    <section className="cta-section">
      <div className="cta-glow-left" />
      <div className="cta-glow-right" />
      <div className="cta-card">
        <div className="cta-tag">Bengaluru · Remote · Aerospace-Grade</div>
        <h2>Ready to stop watching and start building?</h2>
        <p>
          Join the cohort where engineers build products, not portfolios.
          Applications open now for July 2026.
        </p>
        <div className="cta-actions">
          <a
            href="https://duxesacademy.com/workshop"
            className="btn-primary"
            target="_blank"
            rel="noopener noreferrer"
          >
            Apply Now — ₹99 Masterclass ↗
          </a>
          <Link to="/courses" className="btn-ghost">
            Explore Programs
          </Link>
        </div>
      </div>
    </section>
  );
}

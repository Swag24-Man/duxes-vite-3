import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div className="footer-brand">
          <Link className="nav-logo" to="/">
            <div className="logo-mark">Dx</div>
            Duxes<span style={{ color: 'var(--teal-bright)' }}>Academy</span>
          </Link>
          <p>
            Training the next generation of embedded systems engineers who ship
            real products and get hired — not just certified.
          </p>
        </div>
        <div className="footer-col">
          <h4>Programs</h4>
          <ul>
            <li>
              <a href="https://duxesacademy.com/workshop" target="_blank" rel="noopener noreferrer">
                Embedded Systems Mini Degree
              </a>
            </li>
            <li>
              <a href="https://duxesacademy.com/workshop" target="_blank" rel="noopener noreferrer">
                Product Development Bootcamp
              </a>
            </li>
            <li>
              <a href="https://duxesacademy.com/workshop" target="_blank" rel="noopener noreferrer">
                Aerospace Development Mini Degree
              </a>
            </li>
            <li>
              <a href="https://duxesacademy.com/workshop" target="_blank" rel="noopener noreferrer">
                Comprehensive Engineer Program
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Company</h4>
          <ul>
            <li>
              <a href="#">About Duxes Labs</a>
            </li>
            <li>
              <a href="#">Virtual Lab</a>
            </li>
            <li>
              <a href="#">Hiring Partners</a>
            </li>
            <li>
              <a href="#">Mentors</a>
            </li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Community</h4>
          <ul>
            <li>
              <a href="https://duxesacademy.com/webinar" target="_blank" rel="noopener noreferrer">
                Free Webinar
              </a>
            </li>
            <li>
              <a href="#">Discord</a>
            </li>
            <li>
              <a href="#">LinkedIn</a>
            </li>
            <li>
              <a href="#">GitHub Projects</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © 2026 Duxes Labs Private Limited · Bengaluru, India ·{' '}
          <a href="https://duxesacademy.com" target="_blank" rel="noopener noreferrer">
            duxesacademy.com
          </a>
        </p>
        <div className="made-with">// built by engineers, for engineers</div>
      </div>
    </footer>
  );
}

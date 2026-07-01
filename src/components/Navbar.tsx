import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link className="nav-logo" to="/">
        <div className="logo-mark">Dx</div>
        Duxes<span>Academy</span>
      </Link>
      <ul className="nav-links">
        <li>
          <Link to="/courses">Courses</Link>
        </li>
        <li>
          <Link to="/projects">Projects</Link>
        </li>
        <li>
          <Link to="/ai-tools">AI Tools</Link>
        </li>
        <li>
          <Link to="/alumni">Alumni</Link>
        </li>
      </ul>
      <a
        href="https://duxesacademy.com/webinar"
        className="nav-cta"
        target="_blank"
        rel="noopener noreferrer"
      >
        Join Free Webinar →
      </a>
    </nav>
  );
}

import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav>
      <Link className="nav-logo logo-brand" to="/">
        <img
          src="/images/duxes-academy-logo.png"
          alt="Duxes Academy"
          className="site-logo"
        />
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
    </nav>
  );
}
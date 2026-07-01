import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const PHRASES = [
  'git commit -m "shipped smart hydration dock v1.0"',
  'make flash TARGET=stm32f4 RTOS=freertos',
  'pytest test_can_protocol.py --coverage=98.4%',
  'tflite_convert --model=gesture_net_int8.tflite',
  'ldra_coverage --do178c --dal=C report.html',
  'arinc429_decode --bus=0 --speed=100kbps',
];

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let phraseIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    function type() {
      const el = typedRef.current;
      if (!el) return;
      const cur = PHRASES[phraseIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = cur.slice(0, charIdx);
        if (charIdx === cur.length) {
          deleting = true;
          timeout = setTimeout(type, 2200);
          return;
        }
      } else {
        charIdx--;
        el.textContent = cur.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % PHRASES.length;
        }
      }
      timeout = setTimeout(type, deleting ? 28 : 52);
    }

    type();
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="hero">
      <div className="hero-grid" />
      <div className="hero-glow" />

      <div className="hero-badge">
        <div className="badge-dot" />
        Now enrolling · Bengaluru & Remote
      </div>

      <h1>
        Stop being a <span className="strike">student</span>.<br />
        Start shipping as an <span className="accent">engineer</span>.
      </h1>

      <div className="terminal-line">
        <span className="term-prompt">~/duxes $</span>
        <span id="typed-text" ref={typedRef} />
        <span className="cursor" />
      </div>

      <p className="hero-sub">
        We treat you as an <strong>employee from day one</strong> — not a
        student. You build real products, work on live hardware, and
        graduate with a portfolio that proves you can ship, not just pass
        exams.
      </p>

      <div className="hero-actions">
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

      <div className="hero-support-text">
        For serious learners who want to build real products.
      </div>

      <div className="trust-badges">
        <div className="trust-pill">
          <div className="tp-dot" /> Live Hardware
        </div>
        <div className="trust-pill">
          <div className="tp-dot" /> Mentor Guided
        </div>
        <div className="trust-pill">
          <div className="tp-dot" /> Portfolio Projects
        </div>
        <div className="trust-pill">
          <div className="tp-dot" /> Bengaluru & Remote
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-num">
            94<span>%</span>
          </span>
          <div className="stat-label">Placement Rate</div>
        </div>
        <div className="stat">
          <span className="stat-num">
            3<span>×</span>
          </span>
          <div className="stat-label">Avg Salary Jump</div>
        </div>
        <div className="stat">
          <span className="stat-num">
            100<span>%</span>
          </span>
          <div className="stat-label">Project-Based Learning</div>
        </div>
        <div className="stat">
          <span className="stat-num">
            0<span>%</span>
          </span>
          <div className="stat-label">Theory-Only Classes</div>
        </div>
      </div>
    </section>
  );
}

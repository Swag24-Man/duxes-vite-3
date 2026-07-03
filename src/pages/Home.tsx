import SkillsMarquee from '../components/SkillsMarquee';
import BannerCarousel from '../components/BannerCarousel';
import Hero from '../components/Hero';
import CoursesSection from '../components/CoursesSection';
import ProductsSection from '../components/ProductsSection';
import EngineersSection from '../components/EngineersSection';
import AIWorkflowSection from '../components/AIWorkflowSection';
import ToolsWorkflowSection from '../components/ToolsWorkflowSection';
import DeploymentSection from '../components/DeploymentSection';
import ComparisonSection from '../components/ComparisonSection';
import OfferLetterSection from '../components/OfferLetterSection';
import FinalCTA from '../components/FinalCTA';

const MARQUEE_ITEMS = [
  'Build Real Products',
  'Work Like an Engineer',
  "Ship, Don't Study",
  'DO-178C Certified Skills',
  'TinyML on Real Hardware',
  'RTOS Mastery',
  'Avionics Grade Code',
  'AI-Assisted Development',
  'Get Hired, Not Certified',
];

const BUILD_CARDS = [
  { icon: '📡', title: 'IoT Product', desc: 'Design and ship a connected hardware product end-to-end — sensors, firmware, and cloud sync.', tag: 'IoT' },
  { icon: '🐧', title: 'Embedded Linux Project', desc: 'Bring up a Linux-based embedded board, write drivers, and deploy a working application stack.', tag: 'Embedded Linux' },
  { icon: '🔩', title: 'STM32 / Microcontroller Project', desc: 'Build firmware on real STM32 hardware — peripherals, interrupts, and RTOS task scheduling.', tag: 'STM32' },
  { icon: '📊', title: 'Sensor Dashboard', desc: 'Stream live sensor data from hardware into a working dashboard you design and deploy yourself.', tag: 'Data & UI' },
  { icon: '🤖', title: 'AI + Embedded System', desc: 'Deploy a trained ML model directly onto microcontroller hardware for real-time on-device inference.', tag: 'Edge AI' },
  { icon: '📦', title: 'Portfolio Project', desc: 'Leave with a fully documented, GitHub-ready product that becomes your strongest interview asset.', tag: 'Portfolio' },
];

const STEPS = [
  { icon: '🎯', num: '01', title: 'Apply & Onboard', desc: 'No entrance exam. We review your intent and assign you to a product team and tech stack.' },
  { icon: '🔧', num: '02', title: 'Get Your Brief', desc: 'Receive actual project requirements from a real embedded product — just like a job offer.' },
  { icon: '🤖', num: '03', title: 'Build with AI', desc: 'Use our curated AI toolkit alongside your hardware to design, code, and validate.' },
  { icon: '🛳️', num: '04', title: 'Ship & Review', desc: 'Demo your working product in a sprint review — reviewed by mentors and industry engineers.' },
  { icon: '💼', num: '05', title: 'Get Placed', desc: 'Your portfolio and project go directly to our hiring partners. Your product is your resume.' },
];

export default function Home() {
  return (
    <>
      <SkillsMarquee />

      <Hero />

      {/* <BannerCarousel /> */}

      {/* ── MARQUEE ── */}
      <div className="manifesto">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i}>
              {item}
              <span className="marquee-sep">◆</span>
            </span>
          ))}
        </div>
      </div>

      <CoursesSection />

      {/* ── WHAT YOU WILL BUILD ── */}
      <section className="build-section">
        <div className="section-eyebrow">// What You'll Build</div>
        <h2 className="section-title">Not coursework. Real product builds.</h2>

        <div className="build-grid">
          {BUILD_CARDS.map((card) => (
            <div className="build-card reveal" key={card.title}>
              <div className="build-icon">{card.icon}</div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
              <span className="build-tag">{card.tag}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="how-section">
        <div className="section-eyebrow">// The Process</div>
        <h2 className="section-title">Day one, you're on the team.</h2>

        <div className="how-steps reveal">
          {STEPS.map((step) => (
            <div className="step" key={step.num}>
              <div className="step-circle">
                {step.icon}
                <div className="step-num">{step.num}</div>
              </div>
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS (id="projects" merged-page-section) ── */}
      <ProductsSection />
      <EngineersSection />

      {/* ── AI TOOLS (id="ai-tools" merged-page-section) ── */}
      <AIWorkflowSection />
      <ToolsWorkflowSection />

      {/* ── ALUMNI (id="alumni" merged-page-section) ── */}
      <DeploymentSection />
      <ComparisonSection />
      <OfferLetterSection />

      {/* ── CTA (before footer) ── */}
      <FinalCTA />
    </>
  );
}

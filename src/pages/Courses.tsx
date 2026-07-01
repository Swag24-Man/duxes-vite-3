import CoursesSection from '../components/CoursesSection';

export default function Courses() {
  return (
    <>
      <section className="page-hero">
        <div className="page-hero-grid" />
        <div className="page-hero-badge">Courses</div>
        <h1>
          Courses Offered by <span className="ph-accent">Duxes Academy</span>
        </h1>
        <p>
          Practical, project-driven embedded systems programs — mapped to real
          hiring tracks at Tata Elxsi, KPIT, Cyient, and Mistral Solutions.
        </p>
      </section>
      <CoursesSection />
    </>
  );
}

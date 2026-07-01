// Corresponds to the "── PAGE HERO ──" block above the projects grid in the
// original HTML (id="projects" merged-page-section).
export default function ProductsSection() {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" />
      <div className="page-hero-badge">Live Cohort Builds</div>
      <h1>
        Real products. Real engineers. <span className="ph-accent">Right now.</span>
      </h1>
      <p>
        Every project here is being actively developed inside the Duxes Virtual
        Lab — treated as an employee sprint, not an assignment.
      </p>
    </section>
  );
}

// Corresponds to the "── PAGE HERO ──" block above the AI tools bento grid
// in the original HTML (id="ai-tools" merged-page-section).
export default function AIWorkflowSection() {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" />
      <div className="page-hero-badge">AI-Augmented Engineering</div>
      <h1>
        The actual <span className="ph-accent">AI workflow</span> we teach.
      </h1>
      <p>
        Copilot, Claude, Edge Impulse, and AI-assisted DO-178C tooling — the
        same AI-augmented stack used in industry, built into every Duxes
        program.
      </p>
    </section>
  );
}

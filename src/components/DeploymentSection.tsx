// Corresponds to the alumni "── PAGE HERO ──" block in the original HTML
// (id="alumni" merged-page-section). The full philosophy comparison table
// (intro + column labels + rows) lives in ComparisonSection, matching the
// original single <section id="how"> wrapper exactly.
export default function DeploymentSection() {
  return (
    <section className="page-hero">
      <div className="page-hero-grid" />
      <div className="page-hero-badge">Alumni Voices</div>
      <h1>
        From cohort to <span className="ph-accent">offer letter</span>.
      </h1>
      <p>
        Real placements at KPIT, Tata Elxsi, Cyient, Mistral Solutions, L&amp;T,
        and the ISRO vendor ecosystem — in their own words.
      </p>
    </section>
  );
}

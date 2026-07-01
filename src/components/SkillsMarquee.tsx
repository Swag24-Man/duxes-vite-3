const SKILLS = [
  'Embedded Product Development',
  'Live Hardware Learning',
  'Project-First Training',
  'TinyML on Real Hardware',
  'RTOS Mastery',
  'AI-Assisted Development',
  'Avionics Grade Code',
  'STM32 · ESP32 · RTOS · CAN',
  'Portfolio-Ready Projects',
  'Mentor-Guided Learning',
  'Build Real Products',
  'Career-Focused Training',
];

export default function SkillsMarquee() {
  return (
    <section
      className="skills-marquee-section"
      aria-label="Duxes Academy skills and strengths"
    >
      <div className="skills-marquee">
        <div className="skills-marquee-track">
          <div className="skills-marquee-group">
            {SKILLS.map((s) => (
              <span className="skills-marquee-item" key={s}>
                {s}
              </span>
            ))}
          </div>
          <div className="skills-marquee-group" aria-hidden="true">
            {SKILLS.map((s) => (
              <span className="skills-marquee-item" key={`dup-${s}`}>
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

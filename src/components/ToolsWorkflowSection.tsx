// Corresponds to the "── AI TOOLS ──" section (.tools-section#tools) in the
// original HTML.
const TOOL_LIST = [
  'GitHub Copilot for embedded C & C++ autocomplete',
  'LLM-assisted MISRA rule checking and code review',
  'AI-generated test vector creation for HIL simulation',
  'Claude / GPT for requirements traceability documentation',
  'TinyML model training on Edge AI accelerators',
  'AI-assisted DO-178C artifact generation',
];

const TOOL_CARDS = [
  { chip: 'Edge AI', icon: '🧠', title: 'TinyML & Edge Inference', desc: 'Deploy neural nets to microcontrollers. TensorFlow Lite, Edge Impulse, STM32 AI toolchain.' },
  { chip: 'ALM', icon: '🗂', title: 'Requirements & Traceability', desc: 'Use AI to maintain DO-178C traceability from FR → SYS → SDD → LLR with zero manual overhead.' },
  { chip: 'Static Analysis', icon: '🔍', title: 'AI-Powered Code Quality', desc: 'Automated MISRA C compliance, dead-code detection, and LDRA-style coverage analysis.' },
  { chip: 'Simulation', icon: '🖥', title: 'HIL & Virtual Testing', desc: "Test on simulated hardware before physical boards. AI generates edge-case inputs you'd never think of." },
];

export default function ToolsWorkflowSection() {
  return (
    <section className="tools-section" id="tools">
      <div className="section-eyebrow">// AI-Powered Workflow</div>
      <h2 className="section-title">The actual tools. The actual workflow.</h2>

      <div className="tools-bento reveal">
        <div className="tool-card big">
          <div className="tool-chip">Core AI Stack</div>
          <div className="tool-icon">⚡</div>
          <h3>You'll use AI the way industry uses it — to ship faster, not to cheat</h3>
          <p>
            Duxes integrates AI tools at every layer of the embedded
            development lifecycle. From requirement analysis to code
            generation, static analysis, and documentation — you'll be an
            AI-augmented engineer the market hasn't seen yet.
          </p>
          <ul className="tool-list">
            {TOOL_LIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        {TOOL_CARDS.map((card) => (
          <div className="tool-card" key={card.title}>
            <div className="tool-chip">{card.chip}</div>
            <div className="tool-icon">{card.icon}</div>
            <h3>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

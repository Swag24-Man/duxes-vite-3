// Corresponds to the "── PHILOSOPHY ──" section (.section#how) in the
// original HTML — the "Every other academy teaches. We deploy you." intro
// plus the 5 bad-vs-good comparison rows, kept as a single <section> to
// match the original DOM structure exactly.
const PHILOSOPHY_ROWS = [
  {
    num: '01',
    badLabel: '✕ Watch & Test',
    badTitle: 'You watch videos and pass quizzes',
    badDesc: 'A multiple choice test at the end. A certificate PDF. Zero lines of code running on real hardware.',
    goodLabel: '✓ Build & Ship',
    goodTitle: "You're assigned a sprint on day one",
    goodDesc: 'Real Jira ticket. Real codebase. Real deadline. Your first PR goes up within 48 hours of joining — reviewed by a senior mentor, just like a job.',
    exampleIcon: '💬',
    exampleText: (
      <>
        A student on week 2 of the Embedded Mini Degree:{' '}
        <strong>
          "I submitted my first pull request yesterday. It got rejected with 6
          review comments. That's the most I've learned in a single day."
        </strong>
      </>
    ),
  },
  {
    num: '02',
    badLabel: '✕ Theory First',
    badTitle: 'You study RTOS concepts for 3 weeks before touching hardware',
    badDesc: 'Task scheduling theory. Context switching diagrams. Semaphore slides. Then a lab exercise on a simulator nobody uses in real jobs.',
    goodLabel: '✓ Hardware First',
    goodTitle: 'You write your first RTOS task on day 3',
    goodDesc: 'Real STM32 board. FreeRTOS. A blinky that becomes a motor controller by week 4. You learn the theory because the hardware demands it — not the other way around.',
    exampleIcon: '🔧',
    exampleText: (
      <>
        Current sprint in the bootcamp:{' '}
        <strong>
          Students are tuning PID gains on a BLDC motor controller — a task
          they were handed on day 3, running on actual hardware by day 6.
        </strong>
      </>
    ),
  },
  {
    num: '03',
    badLabel: '✕ AI = Cheating',
    badTitle: 'Other academies ban AI tools or ignore them entirely',
    badDesc: '"Write it yourself." "Don\'t use Copilot." As if every embedded engineer at Tata Elxsi isn\'t already using AI to accelerate their work.',
    goodLabel: '✓ AI = Superpower',
    goodTitle: 'We teach you to engineer with AI, not around it',
    goodDesc: 'GitHub Copilot for embedded C. Claude for traceability docs. Edge Impulse for TinyML. You graduate as an AI-augmented engineer — exactly what the market wants in 2026.',
    exampleIcon: '🤖',
    exampleText: (
      <>
        Current workflow:{' '}
        <strong>
          Students use AI to generate DO-178C LLR-to-code traceability
          matrices — a task that used to take senior engineers 2 days. Our
          students do it in 2 hours, then verify it manually.
        </strong>
      </>
    ),
  },
  {
    num: '04',
    badLabel: '✕ Certificate as Proof',
    badTitle: 'You graduate with a PDF and a course completion badge',
    badDesc: 'Interviewers have seen thousands of these. An "Embedded Systems Certified" badge on LinkedIn gets you nowhere in a KPIT technical round.',
    goodLabel: '✓ Product as Proof',
    goodTitle: 'You graduate with a GitHub repo and a shipped product',
    goodDesc: "A live CAN bus logger. A TinyML gesture recogniser running on STM32. An ARINC 429 stack with DO-178C artefacts. Interviewers don't need to ask — they can read the code.",
    exampleIcon: '📦',
    exampleText: (
      <>
        What Aditya said after his KPIT interview:{' '}
        <strong>
          "The interviewer asked me to walk through my code. I had nothing to
          hide — I'd written every line. Offer letter came the same week."
        </strong>
      </>
    ),
  },
  {
    num: '05',
    badLabel: '✕ Watered-Down Stack',
    badTitle: '"Hello World" → Arduino → simple sensor project',
    badDesc: "Beginner-safe abstractions that have nothing to do with how embedded software is actually built at Safran, L&T, or HAL. You'd need another year of on-the-job learning to become useful.",
    goodLabel: '✓ Production Stack from Day 1',
    goodTitle: 'DO-178C · MISRA-C · FreeRTOS · HIL · CAN FD',
    goodDesc: "The exact same tools, standards, and workflows used in aerospace and automotive embedded software teams. You're not preparing for the job — you're already doing it.",
    exampleIcon: '✈️',
    exampleText: (
      <>
        What Priya's Tata Elxsi interviewer said:{' '}
        <strong>
          "When they asked about LLR-to-code traceability, I showed them
          screenshots from my own project. They said they hadn't seen that
          from a fresher before."
        </strong>
      </>
    ),
  },
];

export default function ComparisonSection() {
  return (
    <section className="section" id="how">
      <div className="section-eyebrow">// Our Philosophy</div>

      <div className="philo-intro">
        <h2 className="section-title" style={{ marginBottom: 0 }}>
          Every other academy teaches.
          <br />
          We <span className="rose">deploy</span> you.
        </h2>
        <div className="philo-intro-right">
          Most embedded courses give you slides, quizzes, and a certificate.
          You graduate knowing <strong>about</strong> embedded systems.
          <br />
          <br />
          At Duxes, you work on a real team, with a real codebase, shipping
          real features to a real deadline — from day one. Here's exactly
          what that difference looks like in practice.
        </div>
      </div>

      <div className="philo-col-labels reveal">
        <div />
        <div className="philo-col-label bad">✕ &nbsp;Every other academy</div>
        <div />
        <div className="philo-col-label good">✓ &nbsp;The Duxes way</div>
      </div>

      {PHILOSOPHY_ROWS.map((row) => (
        <div className="philo-row reveal" key={row.num}>
          <div className="philo-row-num">{row.num}</div>
          <div className="philo-bad">
            <div className="philo-bad-label">{row.badLabel}</div>
            <h4>{row.badTitle}</h4>
            <p>{row.badDesc}</p>
          </div>
          <div className="philo-vs">vs</div>
          <div className="philo-good">
            <div className="philo-good-label">{row.goodLabel}</div>
            <h4>{row.goodTitle}</h4>
            <p>{row.goodDesc}</p>
          </div>
          <div className="philo-example">
            <div className="philo-example-icon">{row.exampleIcon}</div>
            <p>{row.exampleText}</p>
          </div>
        </div>
      ))}
    </section>
  );
}

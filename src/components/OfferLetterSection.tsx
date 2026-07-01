// Corresponds to the "── TESTIMONIALS ──" section (.testimonials#testimonials)
// in the original HTML.
const TESTIMONIALS = [
  {
    tag: 'Placed @ KPIT Technologies',
    quote:
      "I'd been applying for embedded roles for 8 months with my B.Tech degree and zero luck. After 2 months at Duxes, I walked into KPIT's technical round with an actual CAN bus logger I'd built and tested myself. The interviewer asked me to explain my code. I had nothing to hide — I'd written every line. Offer letter came the same week.",
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Aditya Ramesh',
    role: 'Embedded Software Engineer · KPIT Technologies',
  },
  {
    tag: 'Placed @ Tata Elxsi',
    quote:
      "The aerospace module was intense — DO-178C traceability, HIL tests, MISRA reviews. But that's exactly what Tata Elxsi's avionics team does every day. I wasn't learning to pass an interview, I was literally doing the job already. When they asked about LLR-to-code traceability, I showed them screenshots from my own project.",
    avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Priya Krishnan',
    role: 'Avionics Software Engineer · Tata Elxsi',
  },
  {
    tag: 'Placed @ Cyient',
    quote:
      "I joined the 2-week bootcamp just to see what the hype was about. By day 3 I was writing RTOS tasks. By day 10 I was doing code review on someone else's interrupt handlers. The pace is brutal but it's the only way to actually learn. Got my offer from Cyient 3 weeks after completing the program.",
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Suresh Kumar',
    role: 'Embedded Systems Engineer · Cyient',
  },
  {
    tag: 'Placed @ Mistral Solutions',
    quote:
      "What got me the job wasn't my marks — it was the TinyML model I deployed on STM32 during the mini degree. Mistral's team actually asked me to walk them through the quantization process and the inference latency tradeoffs. I'd spent three weeks on exactly that problem. It was basically a paid technical discussion.",
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Meghna Nair',
    role: 'AI/Embedded Engineer · Mistral Solutions',
  },
  {
    tag: 'Placed @ L&T Technology Services',
    quote:
      "Every other course I tried had me watching videos and answering quizzes. Duxes assigned me a real bootloader project and gave me a week to deliver. I failed the first sprint review — and that failure taught me more than 6 months of YouTube tutorials. That's a completely different learning model and it works.",
    avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Vikram Rao',
    role: 'Firmware Engineer · L&T Technology Services',
  },
  {
    tag: 'Placed @ ISRO Vendor Ecosystem',
    quote:
      'Coming from a mechanical background, I was terrified of writing embedded C from scratch. But the AI copilot workflow at Duxes meant I could focus on understanding what the code does, not just syntax. The combination of hands-on hardware + AI tools + mentors reviewing my PRs is why I have a job today.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&q=80&auto=format&fit=crop&crop=face',
    name: 'Divya Sharma',
    role: 'Systems Software Engineer · ISRO Vendor',
  },
];

export default function OfferLetterSection() {
  return (
    <section className="testimonials" id="testimonials">
      <div className="section-eyebrow">// Alumni Voices</div>
      <h2 className="section-title">
        From cohort to <span className="rose">offer letter</span>.
      </h2>

      <div className="testi-grid">
        {TESTIMONIALS.map((t) => (
          <div className="testi-card reveal" key={t.name}>
            <div className="testi-tag">{t.tag}</div>
            <div className="testi-quote">{t.quote}</div>
            <div className="testi-author">
              <div className="avatar">
                <img src={t.avatar} alt={t.name} />
              </div>
              <div className="author-info">
                <div className="author-name">{t.name}</div>
                <div className="author-role">{t.role}</div>
              </div>
              <a
                className="li-link"
                href="https://www.linkedin.com/in/"
                target="_blank"
                rel="noopener noreferrer"
                title="View on LinkedIn"
              >
                in
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

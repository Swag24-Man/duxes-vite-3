export interface Project {
  featured: boolean;
  image: string;
  imageAlt: string;
  statusDotClass: string;
  statusText: string;
  stack: string[];
  track: string;
  title: string;
  description: string;
  avatars: string[];
  teamLabel: string;
  githubUrl: string;
  githubLabel: string;
}

export const projects: Project[] = [
  {
    featured: true,
    image: `https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=80&auto=format&fit=crop`,
    imageAlt: `Smart embedded product with sensors and display`,
    statusDotClass: ``,
    statusText: `Active Sprint`,
    stack: [`STM32F4`, `FreeRTOS`, `BLE 5.0`, `TinyML`, `C/C++`, `MISRA-C`],
    track: `// Flagship Product · Embedded Systems Mini Degree`,
    title: `Frost Aura — Smart Hydration & Wellness Dock`,
    description: `Our signature shipped product and the live case study at the heart of Duxes Academy. Students are actively extending v1.0 — adding AI-powered hydration prediction using body temperature and activity patterns, a BLE 5.0 companion protocol, and an RTOS scheduler optimised for ultra-low power sleep modes. Every sprint mirrors how a funded hardware startup runs — requirements, reviews, CI, and a shippable binary at the end of each two-week cycle. This product has already been demoed at Indiegogo and BackerKit.`,
    avatars: [`https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `+2 engineers on sprint`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ v2.1-dev`,
  },
  {
    featured: false,
    image: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop`,
    imageAlt: `Automotive ECU and CAN bus hardware`,
    statusDotClass: ``,
    statusText: `In Validation`,
    stack: [`STM32G4`, `CAN FD`, `FreeRTOS`, `Python`],
    track: `// Automotive Track · Bootcamp Cohort`,
    title: `Multi-Node CAN FD Data Logger`,
    description: `A two-node automotive CAN FD data logger with time-stamped frame capture, SD card DMA write, and a Python-based PC decoder tool. Students are currently in HIL validation — injecting fault frames to verify error-handling behaviour against an ISO 11898 requirement set.`,
    avatars: [`https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `2 engineers`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ main`,
  },
  {
    featured: false,
    image: `https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80&auto=format&fit=crop`,
    imageAlt: `Neural network edge AI chip inference`,
    statusDotClass: `amber`,
    statusText: `Model Training`,
    stack: [`Edge Impulse`, `TF Lite`, `STM32H7`, `IMU`],
    track: `// Edge AI Track · Mini Degree`,
    title: `On-Device Gesture Recognition System`,
    description: `A 6-axis IMU gesture classifier running fully on-chip with no cloud dependency. Students are training a quantised INT8 model using Edge Impulse, targeting &lt;12ms inference latency on STM32H7. Current sprint: optimising the feature pipeline to cut RAM usage below 48KB.`,
    avatars: [`https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `3 engineers`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ feature/int8`,
  },
  {
    featured: false,
    image: `https://images.unsplash.com/photo-1464618663641-bbdd760ae84a?w=600&q=80&auto=format&fit=crop`,
    imageAlt: `Aircraft cockpit avionics displays and controls`,
    statusDotClass: `blue`,
    statusText: `Code Review`,
    stack: [`ARINC 429`, `DO-178C DAL-C`, `MISRA-C`, `C99`],
    track: `// Aerospace Track · Mini Degree`,
    title: `ARINC 429 Receiver / Transmitter Stack`,
    description: `A fully MISRA-C compliant ARINC 429 protocol stack with label-based decoding, BNR/BCD data type support, and a DO-178C DAL-C requirements suite. Currently in peer code review sprint — students are generating LLR-to-code traceability using AI-assisted documentation and verifying with LDRA-style static analysis.`,
    avatars: [`https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `2 engineers`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ review/dal-c`,
  },
  {
    featured: false,
    image: `https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=600&q=80&auto=format&fit=crop`,
    imageAlt: `Electronic motor controller PCB with components`,
    statusDotClass: ``,
    statusText: `Hardware Bring-Up`,
    stack: [`FreeRTOS`, `FOC`, `STM32G0`, `CAN`, `Python`],
    track: `// Embedded Systems Track · Mini Degree`,
    title: `RTOS-Based BLDC Motor Controller`,
    description: `A field-oriented control (FOC) BLDC motor driver running on FreeRTOS with three concurrent tasks — current sensing, velocity PID loop, and CAN telemetry. The team just completed PCB bring-up and is now tuning the PID gains on real hardware using a custom Python logging dashboard they built in sprint 3.`,
    avatars: [`https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `3 engineers`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ hw/bringup`,
  },
  {
    featured: false,
    image: `https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80&auto=format&fit=crop`,
    imageAlt: `Hardware test bench with PCBs and test equipment`,
    statusDotClass: `blue`,
    statusText: `Integration Testing`,
    stack: [`Python`, `pytest`, `UART/SPI`, `CI/CD`, `DO-178C`],
    track: `// Aerospace Testing Track · Mini Degree`,
    title: `Open-Source HIL Test Framework`,
    description: `A Python-based hardware-in-the-loop test runner that communicates with a target STM32 over UART/SPI, injects stimulus vectors, captures outputs, and generates DO-178C-compliant test reports automatically. The team is integrating it into a GitHub Actions CI pipeline so tests run on every commit — like a real avionics software team.`,
    avatars: [`https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=60&h=60&q=80&auto=format&fit=crop&crop=face`, `https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&q=80&auto=format&fit=crop&crop=face`],
    teamLabel: `2 engineers`,
    githubUrl: `https://github.com/duxeslabs`,
    githubLabel: `⎇ ci/integration`,
  },
];
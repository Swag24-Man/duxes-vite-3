import { Project } from '../types/project';

export const projects: Project[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. Flight Cabin Smoke Detection System
  // ─────────────────────────────────────────────────────────────
  {
    id: `flight-cabin-smoke-detection-system`,
    slug: `flight-cabin-smoke-detection-system`,
    title: `Flight Cabin Smoke Detection System`,
    status: `Completed`,
    category: `Aerospace Safety`,
    shortDescription: `An embedded system designed to detect smoke in aircraft cabins using advanced sensors and real-time processing, enhancing passenger safety.`,
    image: `https://images.unsplash.com/photo-1464618663641-bbdd760ae84a?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/flight-cabin-smoke-detection-system`,
    overview: `This project builds a cabin smoke detection unit that continuously monitors air quality inside an aircraft cabin and raises an alarm the moment smoke particles cross a safe threshold. Rather than a simple buzzer-on-trigger circuit, the system uses real-time sensor fusion and firmware-level filtering to tell the difference between genuine smoke events and false positives like dust or condensation — the exact discipline that safety-critical avionics systems demand.`,
    problemStatement: `Cabin fires and smoke events are rare but catastrophic if not caught early. Legacy smoke detectors in many training and retrofit contexts are slow to respond, prone to false alarms, and give crew very little diagnostic information beyond a binary alarm state. Aircraft cabins also present a harder sensing environment than a home or office — airflow from ventilation systems, pressure changes, and confined space all affect how smoke particles behave.`,
    solution: `The system pairs an optical smoke chamber sensor with a temperature/humidity sensor, sampled continuously by a microcontroller running a lightweight signal-processing pipeline. Raw sensor readings are filtered and compared against a rolling baseline, so gradual environmental drift doesn't trigger false alarms while a genuine smoke spike is caught within seconds. Detected events are logged with a timestamp and sensor snapshot, and an alert is raised through both a local audible/visual indicator and a status output that a cabin monitoring panel can read.`,
    keyFeatures: [
      `Real-time optical smoke particle detection`,
      `Rolling-baseline filtering to reduce false alarms`,
      `Temperature and humidity cross-referencing for higher confidence detection`,
      `Local audible and visual alarm indicators`,
      `Event logging with timestamp and sensor snapshot`,
      `Status output compatible with a cabin monitoring panel`,
      `Low-latency detection-to-alarm response time`,
    ],
    technologiesUsed: [`Embedded C`, `Real-Time Sensor Fusion`, `Signal Filtering`, `UART Communication`],
    hardwareUsed: [`Optical Smoke Sensor`, `Temperature/Humidity Sensor`, `STM32 Microcontroller`, `Audible/Visual Alarm Module`],
    softwareUsed: [`STM32CubeIDE`, `Embedded C`, `Serial Debug Console`],
    developmentStage: `Completed`,
    learningValue: `Students working on this project learn how safety-critical detection systems are actually built — not just reading a sensor, but designing a filtering pipeline that separates real events from noise, something that matters far beyond aerospace. It's a hands-on introduction to sensor fusion, false-positive reduction, and the mindset of designing for a scenario that must not fail silently.`,
    useCases: [
      `Aircraft cabin fire and smoke early-warning systems`,
      `Retrofit smoke detection for older aircraft cabin monitoring panels`,
      `Adaptable to other enclosed-space safety monitoring (server rooms, control cabins)`,
      `Training reference system for avionics safety coursework`,
    ],
    futureScope: [
      `Add wireless reporting to a central cabin monitoring dashboard`,
      `Integrate multi-sensor voting logic across several cabin zones`,
      `Add DO-178C-oriented documentation and traceability for certification readiness`,
      `Miniaturise the sensor module for easier retrofit installation`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. FROST — Smart Hydration Reminder System
  // ─────────────────────────────────────────────────────────────
  {
    id: `frost-smart-hydration-reminder-system`,
    slug: `frost-smart-hydration-reminder-system`,
    title: `FROST – Smart Hydration Reminder System`,
    status: `Testing Phase`,
    category: `IoT & Wellness`,
    shortDescription: `A wellness-focused IoT device that reminds users to stay hydrated using sensors, audio alerts, and BLE-based communication.`,
    image: `https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/frost-smart-hydration-reminder-system`,
    overview: `FROST is a countertop wellness device that helps people build a consistent hydration habit without needing to think about it. It tracks how much water has been consumed from its dock, calculates whether the user is on pace for a healthy daily intake, and nudges them with a gentle audio alert and a companion BLE notification when they're falling behind.`,
    problemStatement: `Most people don't track their water intake, and generic phone reminders are easy to ignore because they aren't tied to any real data about whether the person has actually had water recently. There's a gap between "reminder apps that guess" and a device that actually knows.`,
    solution: `FROST uses a combination of weight/level sensing on its dock and a real-time clock to build an actual picture of drinking behaviour throughout the day, not just a fixed timer. A microcontroller runs the tracking logic and drives a local audio alert when intake falls behind a target curve, while a BLE link pushes the same status to a companion app so the reminder isn't limited to when the user is near the dock. The whole system is designed around low-power sleep cycles so it can run for extended periods without constant charging.`,
    keyFeatures: [
      `Real-time water intake tracking from the dock sensor`,
      `Adaptive reminder timing based on actual drinking pace, not a fixed timer`,
      `Local audio alert plus BLE companion app notification`,
      `Daily hydration goal tracking and progress summary`,
      `Low-power sleep/wake cycling for extended battery life`,
      `BLE 5.0 pairing with a companion mobile app`,
    ],
    technologiesUsed: [`BLE 5.0`, `Embedded C`, `Low-Power RTOS Scheduling`, `Sensor Calibration`],
    hardwareUsed: [`Load/Level Sensor`, `STM32 Microcontroller`, `BLE Module`, `Audio Buzzer`, `Battery Management Circuit`],
    softwareUsed: [`STM32CubeIDE`, `FreeRTOS`, `BLE Companion App (prototype)`],
    developmentStage: `Testing Phase`,
    learningValue: `This project teaches the full loop of building a consumer wellness IoT device: sensing real-world behaviour, translating it into a meaningful reminder (not just a timer), and connecting it to a companion app over BLE — all while budgeting for battery life, which is where most first-time IoT projects fall down.`,
    useCases: [
      `Personal hydration tracking for home or office desks`,
      `Wellness product for gyms and fitness-focused users`,
      `Adaptable to medication or supplement reminder use cases`,
      `Elderly care hydration monitoring with caregiver notifications`,
    ],
    futureScope: [
      `Add temperature control to keep water at a preferred drinking temperature`,
      `Cloud sync for long-term hydration history and trends`,
      `AI-based hydration prediction using activity and temperature data`,
      `Multi-user support for shared household docks`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. Automated Storage Tower
  // ─────────────────────────────────────────────────────────────
  {
    id: `automated-storage-tower`,
    slug: `automated-storage-tower`,
    title: `Automated Storage Tower`,
    status: `Completed`,
    category: `Automation & Robotics`,
    shortDescription: `An autonomous, multi-level storage and retrieval system designed to handle luggage of varying sizes. Users can access the tower remotely using a secure OTP-based system.`,
    image: `https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/automated-storage-tower`,
    overview: `The Automated Storage Tower is a multi-level, motor-driven storage and retrieval unit that stores items of varying sizes (like luggage) and returns them to the correct owner automatically. Instead of a shared key or a staffed counter, users request and retrieve their stored item using a secure one-time-password flow, and the tower's control system handles the mechanical retrieval end to end.`,
    problemStatement: `Manual luggage/item storage counters need staff, are slow at peak times, and depend on trust in whoever is handling the key or token system. Spaces like transit hubs, hostels, and co-working facilities need a way to store and retrieve items securely without a human in the loop for every transaction.`,
    solution: `Each storage slot in the tower is tracked by the control system, which drives a motorised retrieval mechanism to bring the correct slot to the access point. A user requests access with a registered code, the system generates and validates a one-time password for that transaction, and only then does the motor sequence run to retrieve the correct item — preventing both mix-ups and unauthorized access. Multi-level indexing logic ensures the tower always knows exactly which slot holds which item.`,
    keyFeatures: [
      `Multi-level automated storage and retrieval mechanism`,
      `Secure OTP-based access for every retrieval request`,
      `Slot-level tracking to prevent item mix-ups`,
      `Supports items of varying sizes within the same tower`,
      `Motor-driven retrieval sequencing with position feedback`,
      `Fail-safe handling for incorrect or expired OTP attempts`,
    ],
    technologiesUsed: [`Embedded C`, `Motor Control`, `OTP Authentication Logic`, `Sensor-Based Position Feedback`],
    hardwareUsed: [`Stepper/DC Motors`, `Position Sensors`, `Microcontroller Unit`, `Keypad/Display Interface`, `Locking Mechanism`],
    softwareUsed: [`Embedded C Firmware`, `OTP Generation & Validation Logic`, `Control Panel UI`],
    developmentStage: `Completed`,
    learningValue: `Building this project teaches real mechatronics: coordinating motors, sensors, and control logic to move a physical object precisely and safely, combined with an authentication layer that has to be secure enough for real deployment. It's a strong introduction to how automation and access control intersect in real products.`,
    useCases: [
      `Luggage storage at transit hubs, hostels, and stations`,
      `Secure parcel lockers for residential or office buildings`,
      `Equipment storage and checkout in shared workspaces`,
      `Automated retail storage and dispensing systems`,
    ],
    futureScope: [
      `Add a mobile app for remote OTP requests and slot status`,
      `Integrate weight sensing to auto-verify correct item placement`,
      `Add camera-based verification for high-security deployments`,
      `Scale the slot-indexing logic for larger, multi-tower installations`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. Bio-Medical Surgical Glove Pinhole Detection System
  // ─────────────────────────────────────────────────────────────
  {
    id: `bio-medical-surgical-glove-pinhole-detection-system`,
    slug: `bio-medical-surgical-glove-pinhole-detection-system`,
    title: `Bio-Medical Surgical Glove Pinhole Detection System`,
    status: `Completed`,
    category: `Bio-Medical Engineering`,
    shortDescription: `An automated glove-testing system designed to detect micro pinholes in surgical gloves using high-precision pressure sensors and control logic.`,
    image: `https://images.unsplash.com/photo-1584744646883-ade445c9b1c4?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/bio-medical-surgical-glove-pinhole-detection-system`,
    overview: `This system automates a quality-control step that's critical in surgical glove manufacturing: catching microscopic pinholes that could compromise a sterile barrier during surgery. Instead of a manual visual or dip test, the system pressurises each glove and monitors pressure decay over time using high-precision sensors — a pinhole shows up as a measurable leak rate, not something a human eye could reliably catch.`,
    problemStatement: `Even a microscopic pinhole in a surgical glove can compromise infection control during a procedure, but pinholes of that size are effectively invisible to manual inspection. Manufacturers need a fast, repeatable, automated way to test every glove — or a statistically meaningful sample — without slowing down production.`,
    solution: `Each glove is mounted on the test rig and inflated to a controlled pressure using a regulated air supply. A high-precision pressure sensor continuously logs the pressure curve; a sealed, defect-free glove holds pressure within an expected decay tolerance, while a glove with a pinhole leaks measurably faster. The control logic compares the observed decay rate against a calibrated pass/fail threshold and flags defective units automatically, with a result logged for traceability.`,
    keyFeatures: [
      `Automated pressure-decay testing for every glove`,
      `High-precision pressure sensing to catch microscopic pinholes`,
      `Calibrated pass/fail threshold logic`,
      `Automatic defect flagging with logged test results`,
      `Repeatable, operator-independent testing process`,
      `Designed for integration into a production QC line`,
    ],
    technologiesUsed: [`Embedded C`, `Precision Analog Sensing`, `Control Logic`, `Data Logging`],
    hardwareUsed: [`High-Precision Pressure Sensor`, `Regulated Air Supply Valve`, `Microcontroller Unit`, `Test Rig Fixture`, `Status Indicator Display`],
    softwareUsed: [`Embedded C Firmware`, `Calibration & Threshold Configuration Tool`, `Test Result Logging`],
    developmentStage: `Completed`,
    learningValue: `This project is a hands-on lesson in precision analog sensing and how a real QC system has to be calibrated, thresholded, and made repeatable — the difference between "read a sensor" and "build a test instrument someone can trust with a pass/fail decision."`,
    useCases: [
      `Surgical and examination glove manufacturing QC lines`,
      `Adaptable to other inflatable-seal integrity testing (medical bags, balloons)`,
      `Batch sampling QC for sterile barrier products`,
      `Reference design for pressure-decay leak testing systems`,
    ],
    futureScope: [
      `Integrate with a conveyor system for fully inline automated testing`,
      `Add statistical process control (SPC) dashboards for manufacturing insight`,
      `Support multi-glove parallel testing to increase throughput`,
      `Add automatic report generation for regulatory documentation`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 5. Virtual Lab — Remote Hardware Access Platform
  // ─────────────────────────────────────────────────────────────
  {
    id: `virtual-lab-remote-hardware-access-platform`,
    slug: `virtual-lab-remote-hardware-access-platform`,
    title: `Virtual Lab – Remote Hardware Access Platform`,
    status: `In Progress`,
    category: `EdTech & Remote Systems`,
    shortDescription: `A cloud-connected embedded experimentation platform that allows users to access, program, and monitor real hardware setups remotely.`,
    image: `https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/virtual-lab-remote-hardware-access-platform`,
    overview: `Virtual Lab is the platform that makes Duxes Academy's "learn by building" model possible for remote students. It lets a learner remotely flash firmware onto a real microcontroller board, run their code, watch live sensor/output data, and debug — all from a browser, on hardware that's physically sitting in the Duxes lab.`,
    problemStatement: `Embedded systems education has traditionally required physical access to hardware, which shuts out remote learners or forces academies to ship kits to every student. Simulators help, but they can't fully replicate real hardware timing, noise, and behaviour — the things that actually matter when learning to debug firmware.`,
    solution: `Each lab bench hosts real microcontroller boards connected to a gateway device that handles firmware upload, serial communication, and live telemetry streaming. A cloud-connected control layer queues and routes each user's session to an available board, streams console/sensor output back to the browser in real time, and manages safe reset/cleanup between sessions so the next learner always starts from a known state.`,
    keyFeatures: [
      `Remote firmware flashing to real microcontroller hardware`,
      `Live serial console and sensor data streaming to the browser`,
      `Session queuing and board allocation for multiple concurrent users`,
      `Automatic board reset and cleanup between sessions`,
      `Multi-board support across different MCU families`,
      `Usage logging for mentor review and progress tracking`,
    ],
    technologiesUsed: [`Embedded C`, `WebSocket Streaming`, `Cloud Session Management`, `Remote Firmware Flashing`],
    hardwareUsed: [`STM32 / ESP32 Dev Boards`, `Gateway Controller`, `USB-to-Serial Interfaces`, `Relay-Based Reset Circuit`],
    softwareUsed: [`Node.js Backend`, `WebSocket Server`, `Cloud Hosting`, `Browser-Based IDE Interface`],
    developmentStage: `In Progress`,
    learningValue: `Working on Virtual Lab means building real distributed-systems and infrastructure skills on top of embedded fundamentals — session management, streaming telemetry over the network, and keeping shared physical hardware in a reliable state for the next user, which is a very different problem than a single-user embedded project.`,
    useCases: [
      `Remote embedded systems education for distributed cohorts`,
      `Shared lab infrastructure for academies without per-student hardware kits`,
      `Corporate remote training on specific hardware platforms`,
      `Hardware-in-the-loop CI testing infrastructure`,
    ],
    futureScope: [
      `Add support for logic analyzer and oscilloscope remote access`,
      `Build a scheduling system for reserved lab time slots`,
      `Add collaborative sessions so mentors can co-debug live with students`,
      `Expand board catalog to cover more MCU and SBC families`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 6. Smart Breadboard
  // ─────────────────────────────────────────────────────────────
  {
    id: `smart-breadboard`,
    slug: `smart-breadboard`,
    title: `Smart Breadboard`,
    status: `Prototype Stage`,
    category: `EdTech Hardware`,
    shortDescription: `An educational innovation designed to simplify circuit debugging and prototyping by organizing wiring and highlighting connection errors in real time.`,
    image: `https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/smart-breadboard`,
    overview: `Smart Breadboard reimagines the classic prototyping breadboard as an active teaching tool. Underneath the familiar hole grid, each rail and row is instrumented so the board can sense what's actually connected to what, and give real-time visual feedback — lighting up a bad connection or a short before a beginner spends an hour debugging it by trial and error.`,
    problemStatement: `Beginners lose an enormous amount of learning time to breadboard wiring mistakes — a wire in the wrong row, a forgotten ground connection, an accidental short — that a passive breadboard can never tell them about. This friction turns "just wire it up" into the most frustrating part of learning electronics, well before students even get to the interesting embedded systems concepts.`,
    solution: `Each breadboard row and power rail is connected to a sensing layer that can detect continuity and basic electrical state without interfering with the actual circuit. A microcontroller continuously scans this sensing layer and drives an LED indicator grid that mirrors the breadboard's own layout, lighting up rows in different colours to show "connected as expected," "no connection detected," or "possible short" — giving a learner instant visual feedback instead of a multimeter hunt.`,
    keyFeatures: [
      `Real-time continuity sensing across breadboard rows and rails`,
      `LED grid overlay showing connection status per row`,
      `Automatic short-circuit and floating-connection detection`,
      `Beginner-friendly visual debugging without extra tools`,
      `Standard breadboard footprint — works like a normal breadboard otherwise`,
      `Low-cost sensing design suitable for classroom-scale deployment`,
    ],
    technologiesUsed: [`Embedded C`, `Continuity Sensing`, `Real-Time Scanning Logic`, `LED Matrix Control`],
    hardwareUsed: [`Custom Sensing PCB`, `Microcontroller Unit`, `LED Indicator Grid`, `Standard Breadboard Layout`],
    softwareUsed: [`Embedded C Firmware`, `Row-Scanning Algorithm`],
    developmentStage: `Prototype Stage`,
    learningValue: `Building Smart Breadboard is itself a lesson in signal sensing and real-time scanning logic, and it produces a tool that dramatically shortens the feedback loop for every beginner who uses it afterward — a good example of building embedded tools that teach, not just embedded products that function.`,
    useCases: [
      `Classroom and lab teaching aid for electronics fundamentals`,
      `Self-paced learning kits for beginner embedded/electronics courses`,
      `Quick-debug tool for hobbyist prototyping`,
      `Onboarding tool for new engineers unfamiliar with breadboard wiring`,
    ],
    futureScope: [
      `Add companion app guidance that highlights the exact next wire to place`,
      `Support component-level identification (resistor, LED, IC) via the sensing layer`,
      `Miniaturise the sensing PCB for a slimmer form factor`,
      `Add USB connectivity for logging and review of a student's wiring session`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 7. ROBOL — Kids Programmable Robot ("RORA")
  // ─────────────────────────────────────────────────────────────
  {
    id: `robol-kids-programmable-robot-rora`,
    slug: `robol-kids-programmable-robot-rora`,
    title: `ROBOL – Kids Programmable Robot ("RORA")`,
    status: `Prototype Completed`,
    category: `EdTech Robotics`,
    shortDescription: `A screen-free programmable robot designed to teach children the fundamentals of programming and logic through hands-on interaction.`,
    image: `https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/robol-kids-programmable-robot-rora`,
    overview: `RORA is a small robot built to teach programming logic to children without a screen, keyboard, or coding syntax in sight. Kids "program" RORA using physical, tactile inputs — buttons, cards, or block-like controls that map directly to movement and action commands — building an intuitive sense of sequencing, loops, and cause-and-effect before they ever see a line of code.`,
    problemStatement: `Traditional intro-to-programming tools ask young children to read and type syntax before they understand the underlying logic, which is backwards for how kids actually learn. There's a real gap for a physical, playful tool that teaches sequencing and logical thinking first, and lets syntax come later.`,
    solution: `RORA's onboard controller reads a simple physical instruction interface — for example, a sequence of buttons or cards representing "move forward," "turn," "wait," or "repeat" — and translates that sequence into a real-time motor control program the robot executes immediately. Immediate physical feedback (the robot actually moves) closes the loop between a child's instruction and the result, reinforcing logical thinking through play rather than abstract code reading.`,
    keyFeatures: [
      `Screen-free, tactile programming interface for children`,
      `Real-time translation of physical instructions into robot movement`,
      `Supports basic programming concepts: sequence, repeat, wait`,
      `Safe, child-friendly compact robot chassis`,
      `Immediate physical feedback loop for intuitive learning`,
      `Simple enough for unsupervised classroom use`,
    ],
    technologiesUsed: [`Embedded C`, `Motor Control`, `Instruction Parsing Logic`, `Real-Time Execution`],
    hardwareUsed: [`Compact Robot Chassis`, `DC Motors & Wheels`, `Microcontroller Unit`, `Physical Instruction Input Interface (buttons/cards)`, `Battery Pack`],
    softwareUsed: [`Embedded C Firmware`, `Instruction Sequencing Engine`],
    developmentStage: `Prototype Completed`,
    learningValue: `Beyond the embedded firmware itself, this project teaches how to design for an audience — translating abstract programming concepts (sequence, loop, condition) into a physical, intuitive interface a five-year-old can use, which is a genuinely different design skill than building a tool for engineers.`,
    useCases: [
      `Early childhood coding and logic education in schools`,
      `STEM kits for after-school programs and robotics clubs`,
      `Screen-free learning tool for parents limiting kids' screen time`,
      `Foundation platform for a broader progressive coding curriculum`,
    ],
    futureScope: [
      `Add a graduated "next level" block-coding interface for older kids`,
      `Introduce simple sensors (bump, light) for reactive behaviours`,
      `Add multiplayer/multi-robot cooperative challenges`,
      `Develop a companion teacher dashboard for classroom-scale deployment`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 8. Industrial Water / Chemical Level Monitor & Controller
  // ─────────────────────────────────────────────────────────────
  {
    id: `industrial-water-chemical-level-monitor-controller`,
    slug: `industrial-water-chemical-level-monitor-controller`,
    title: `Industrial Water / Chemical Level Monitor & Controller`,
    status: `Completed`,
    category: `Industrial Automation`,
    shortDescription: `A reliable, intelligent system designed to monitor and control water or chemical levels in tanks and reservoirs automatically.`,
    image: `https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/industrial-water-chemical-level-monitor-controller`,
    overview: `This system continuously monitors liquid levels in industrial tanks and reservoirs — water or chemical — and automatically controls inlet/outlet valves or pumps to keep levels within a safe, defined operating range, without requiring a human to check gauges manually.`,
    problemStatement: `Manual level monitoring in industrial tanks is error-prone and slow to react — overflows, dry-runs, or chemical dosing errors can happen simply because nobody checked the tank in time. Facilities need a system that reacts within seconds, not during the next scheduled walk-around.`,
    solution: `A level sensor continuously reports tank level to a microcontroller running the control logic, which compares the reading against configured high/low thresholds. When the level approaches a limit, the system automatically actuates the appropriate pump or valve to correct it, and raises an alert if levels move outside the safe range faster than the control action can compensate — protecting against both overflow and dry-run conditions. All events are logged for later review.`,
    keyFeatures: [
      `Continuous automated level monitoring`,
      `Automatic pump/valve control to maintain safe level range`,
      `Configurable high/low threshold logic`,
      `Overflow and dry-run protection with alerting`,
      `Event logging for operational review`,
      `Designed for corrosive/chemical-safe sensor compatibility`,
    ],
    technologiesUsed: [`Embedded C`, `Closed-Loop Control Logic`, `Relay/Actuator Control`, `Threshold-Based Alerting`],
    hardwareUsed: [`Level Sensor (ultrasonic/float)`, `Microcontroller Unit`, `Relay Module`, `Pump/Valve Actuator`, `Status Display Panel`],
    softwareUsed: [`Embedded C Firmware`, `Control Logic Configuration Tool`],
    developmentStage: `Completed`,
    learningValue: `This is a foundational industrial automation project — closed-loop control, actuator interfacing, and safety-first alerting logic — the exact category of system used across manufacturing, water treatment, and process industries, giving students a directly transferable skill set.`,
    useCases: [
      `Industrial water storage and treatment tank management`,
      `Chemical dosing and reservoir control in manufacturing`,
      `Agricultural irrigation reservoir automation`,
      `Overflow protection for rooftop and underground water tanks`,
    ],
    futureScope: [
      `Add remote monitoring dashboard with SCADA-style integration`,
      `Support multi-tank coordinated control`,
      `Add predictive alerts based on usage-rate trends`,
      `Integrate with SMS/app-based alerting for remote facility managers`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 9. Contactless Water Level Indicator / Controller
  // ─────────────────────────────────────────────────────────────
  {
    id: `contactless-water-level-indicator-controller`,
    slug: `contactless-water-level-indicator-controller`,
    title: `Contactless Water Level Indicator / Controller`,
    status: `Testing Phase`,
    category: `Industrial Automation`,
    shortDescription: `A reliable, intelligent system designed to monitor and control water or chemical levels in tanks and reservoirs automatically using non-contact sensing.`,
    image: `https://images.unsplash.com/photo-1502691876148-a84978e59af8?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/contactless-water-level-indicator-controller`,
    overview: `This system solves the same tank-level monitoring problem as a traditional level controller, but does it without any sensor touching the liquid — using non-contact sensing methods that avoid corrosion, fouling, and contamination risk, which matters a lot for chemical tanks or potable water systems where a submerged probe is undesirable.`,
    problemStatement: `Contact-based level sensors (floats, probes) degrade over time in corrosive or dirty liquids, need regular maintenance, and can contaminate sensitive tanks like drinking water reservoirs. Facilities need level sensing that never touches the liquid at all.`,
    solution: `A non-contact sensor (such as an ultrasonic or capacitive-through-wall sensing element) is mounted external to or above the tank and measures level without physical contact with the liquid. The microcontroller processes the reflected/measured signal into an accurate level reading, filters out noise from turbulence or vapour, and drives the same kind of automatic control and alerting logic as a contact-based system — with none of the maintenance or contamination downsides.`,
    keyFeatures: [
      `Fully non-contact liquid level sensing`,
      `Corrosion- and contamination-free operation`,
      `Real-time level display and threshold-based control`,
      `Signal filtering for accurate readings despite turbulence`,
      `Automatic pump/valve control integration`,
      `Suitable for potable water and sensitive chemical tanks`,
    ],
    technologiesUsed: [`Embedded C`, `Ultrasonic/Capacitive Sensing`, `Signal Filtering`, `Closed-Loop Control Logic`],
    hardwareUsed: [`Non-Contact Level Sensor`, `Microcontroller Unit`, `Relay Module`, `LCD/LED Display`, `Pump/Valve Actuator`],
    softwareUsed: [`Embedded C Firmware`, `Signal Processing Routines`],
    developmentStage: `Testing Phase`,
    learningValue: `This project teaches non-contact sensing techniques and the extra signal-processing discipline they require compared to a simple contact sensor — a valuable skill set for any application where the sensor can't safely touch what it's measuring.`,
    useCases: [
      `Potable/drinking water tank level monitoring`,
      `Corrosive chemical storage tanks`,
      `Food and pharmaceutical grade liquid storage`,
      `Retrofit upgrade for tanks with failing contact-based sensors`,
    ],
    futureScope: [
      `Add solar-powered standalone deployment for remote tanks`,
      `Integrate with the Industrial Water/Chemical Controller project for a unified product line`,
      `Add long-range wireless reporting for distributed tank networks`,
      `Improve filtering for highly turbulent or foaming liquids`,
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 10. Prostir — Smart Laboratory Stirrer
  // ─────────────────────────────────────────────────────────────
  {
    id: `prostir-smart-laboratory-stirrer`,
    slug: `prostir-smart-laboratory-stirrer`,
    title: `Prostir – Smart Laboratory Stirrer`,
    status: `Prototype Completed`,
    category: `Lab Instrumentation`,
    shortDescription: `A microcontroller-based lab stirrer that uses a BLDC motor and Anders Smart Rotary Knob for precise, real-time speed control. It ensures stable and vibration-free liquid mixing.`,
    image: `https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=900&q=80&auto=format&fit=crop`,
    detailRoute: `/projects/prostir-smart-laboratory-stirrer`,
    overview: `Prostir is a precision laboratory stirrer built around a BLDC motor and closed-loop speed control, designed for labs that need consistent, vibration-free mixing at a precisely set speed — controlled through a smart rotary knob interface instead of a clunky analog dial.`,
    problemStatement: `Cheap lab stirrers often use uncontrolled brushed motors that vibrate, drift in speed under load, and offer no real feedback on actual RPM — a problem when an experiment needs a stable, repeatable mixing speed. Labs need an affordable stirrer that behaves like precision instrumentation, not a toy motor.`,
    solution: `Prostir uses a BLDC motor driven by closed-loop speed control firmware, with real-time RPM feedback used to correct for load changes (like viscosity shifts as a solution mixes) and hold the target speed steady. The Anders Smart Rotary Knob gives the user a tactile, precise way to set and fine-tune the target speed, with the current RPM reflected back through the interface — combining smooth mechanical control with clear real-time feedback.`,
    keyFeatures: [
      `Closed-loop BLDC motor speed control`,
      `Vibration-free, stable mixing even under changing load`,
      `Precision rotary knob interface for speed setting`,
      `Real-time RPM feedback display`,
      `Smooth start-up ramp to avoid liquid splash`,
      `Compact, lab-bench-friendly form factor`,
    ],
    technologiesUsed: [`Embedded C`, `BLDC Motor Control`, `Closed-Loop PID Control`, `Rotary Encoder Interfacing`],
    hardwareUsed: [`BLDC Motor`, `Motor Driver Circuit`, `Anders Smart Rotary Knob`, `Microcontroller Unit`, `RPM Feedback Sensor`],
    softwareUsed: [`Embedded C Firmware`, `PID Control Loop`, `Rotary Input Handling`],
    developmentStage: `Prototype Completed`,
    learningValue: `Prostir is a compact but complete lesson in closed-loop motor control — PID tuning, real-time feedback, and translating a physical knob input into precise electromechanical behaviour — core skills for anyone heading into motor control, robotics, or precision instrumentation roles.`,
    useCases: [
      `Chemistry and biology lab liquid mixing`,
      `Pharmaceutical and quality-control sample preparation`,
      `Educational lab instrumentation for teaching PID control`,
      `Small-batch industrial mixing applications`,
    ],
    futureScope: [
      `Add programmable mixing profiles (ramp, hold, pulse)`,
      `Add temperature sensing for combined heat-and-stir functionality`,
      `Bluetooth logging of mixing sessions for lab record-keeping`,
      `Multi-unit synchronised control for batch processing`,
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

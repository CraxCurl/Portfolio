/**
 * Single source of truth for every piece of content on the site.
 * Edit anything here and it flows through to the UI: no component changes needed.
 */

export const profile = {
  name: "Vinayak Tripathi",
  firstName: "Vinayak",
  logo: "VINAYAK",
  pronouns: "He/Him",
  headline:
    "CSE (AI & Robotics) Undergraduate at VIT Chennai | Building, Learning, and Growing Through Technology",
  role: "AI & Full Stack Developer",
  location: "Chennai, Tamil Nadu, India",
  // Hero: arcade title screen
  titleTop: "VINAYAK",
  titleBottom: "TRIPATHI",
  /** Arcade flavour text. */
  player: "PLAYER 01",
  pressStart: "PRESS START",
  insertCoin: "INSERT COIN TO CONTINUE",
  tagline:
    "I’m a computer science undergraduate studying AI and robotics at VIT Chennai. I build accessible web tools, multiplayer games for campus events and connected safety devices.",
  // Links. `email` is the public address shown on the page; the address the
  // contact form actually delivers to lives in `CONTACT_TO_EMAIL`.
  email: "vinayak02tripathi2006@gmail.com",
  links: {
    github: "https://github.com/CraxCurl",
    leetcode: "https://leetcode.com/u/Vinayak_tripathi/",
    linkedin: "https://www.linkedin.com/in/vinayak-trip/",
  },
  avatar: "/avatar.jpg",
} as const;

export type SectionId =
  | "home"
  | "journey"
  | "arsenal"
  | "adventures"
  | "playworld"
  | "contact";

export interface SectionMeta {
  id: SectionId;
  label: string;
  screen: string;
  href: string;
  tag: string;
  summary: string;
  statBadge: string;
}

/** `screen` is the arcade style caption shown above each section heading. */
export const sections: SectionMeta[] = [
  {
    id: "home",
    label: "Home",
    screen: "Title Screen",
    href: "/",
    tag: "HUD // 01",
    summary: "Character sheet, vital meters and mission control.",
    statBadge: "LV. 2 B.TECH",
  },
  {
    id: "journey",
    label: "Journey",
    screen: "Quest Log",
    href: "/journey",
    tag: "LOG // 02",
    summary: "Clubs at VIT Chennai, NIELIT training, and education timeline.",
    statBadge: "6 QUESTS",
  },
  {
    id: "arsenal",
    label: "Arsenal",
    screen: "Skill Tree",
    href: "/arsenal",
    tag: "TECH // 03",
    summary: "Multi agent AI, full stack MERN, Python, and hardware proficiencies.",
    get statBadge() { return `${skillGroups.flatMap(group => group.skills).length} NODES`; },
  },
  {
    id: "adventures",
    label: "Adventures",
    screen: "Save Slots",
    href: "/adventures",
    tag: "BUILDS // 04",
    summary: "Explore AI assistants, multiplayer games, IoT devices and web tools.",
    get statBadge() { return `${projects.length} BUILDS`; },
  },
  {
    id: "playworld",
    label: "Playworld",
    screen: "Trophy Room",
    href: "/playworld",
    tag: "SCORE // 05",
    summary: "GSSoC'26 selection, Faraway Hackathon Round 2, and achievements.",
    statBadge: "3 TROPHIES",
  },
  {
    id: "contact",
    label: "Contact",
    screen: "Player 2 Join",
    href: "/contact",
    tag: "COMM // 06",
    summary: "Direct transmission terminal, social channels, and collaboration.",
    statBadge: "ONLINE",
  },
];

/** Nav is split around the centre logo, mirroring the reference layout. */
export const navLeft: SectionId[] = ["home", "journey", "arsenal"];
export const navRight: SectionId[] = ["adventures", "playworld", "contact"];

export const about = {
  heading: "The Journey So Far",
  lead: "I build things that sit between AI and the web.",
  paragraphs: [
    "I am a Computer Science (AI & Robotics) undergraduate at Vellore Institute of Technology Chennai. Most of what I build lives where machine learning meets an interface someone actually has to use: multi agent systems, accessibility tooling, graph based fraud detection, and IoT safety devices.",
    "I was selected as a GSSoC'26 Contributor in the Open Source + AI/Agents track from a pool of 35,000+ applicants, trained in full stack MERN development at NIELIT Lucknow and data analytics at NIELIT Gorakhpur, and I currently serve on the web development teams of both the Robotics Club and Android Club at VIT Chennai.",
    "I like problems where the hard part is not the model: it is making the whole thing hold together, stay fast, and degrade gracefully when something upstream fails.",
  ],
} as const;

export type TimelineItem = {
  role: string;
  org: string;
  meta: string;
  period: string;
  summary: string;
  current?: boolean;
  kind: "work" | "education";
};

export const timeline: TimelineItem[] = [
  {
    role: "Web Development Member",
    org: "Robotics Club, VIT Chennai",
    meta: "Chennai, Tamil Nadu, India · On site",
    period: "Jul 2026 to Present",
    summary:
      "Selected as a Web Development Member of the Robotics Club, VIT Chennai, contributing to web development initiatives and technical projects.",
    current: true,
    kind: "work",
  },
  {
    role: "Technical Member",
    org: "Android Club, VIT Chennai",
    meta: "Chennai, Tamil Nadu, India · On site",
    period: "Jun 2026 to Present",
    summary:
      "Selected as a Technical Member of the Android Club through the 2026 recruitment cycle. Technical Organising Committee for Zero to First Commit, Agent Arena, and Hacktoberfest Hackaday. Shipped AC Feud and Pixel Heist for campus expos.",
    current: true,
    kind: "work",
  },
  {
    role: "Summer Trainee: Full Stack (MERN)",
    org: "NIELIT, Lucknow",
    meta: "Lucknow, Uttar Pradesh, India · Hybrid · Part time",
    period: "Jun 2026 to Aug 2026",
    summary:
      "6 week, 90 hour summer training in full stack development through MERN stack at NIELIT Lucknow. Frontend and backend development using HTML, CSS, JavaScript, React.js, Node.js and Express.js with hands on REST APIs, JSX, state, routing, MySQL and MongoDB.",
    kind: "work",
  },
  {
    role: "Summer Trainee: Data Analytics",
    org: "NIELIT, Gorakhpur",
    meta: "Gorakhpur, Uttar Pradesh, India · On site",
    period: "Jun 2026 to Jul 2026",
    summary:
      "4 week summer training in data analytics using spreadsheets and Power BI at NIELIT Gorakhpur. Mastered pivot tables, financial arithmetic, data visualization, and interactive dashboards, completing with an S Grade (80% and above).",
    kind: "work",
  },
  {
    role: "Cybersecurity Department Member",
    org: "Robotics Club, VIT Chennai",
    meta: "Chennai, Tamil Nadu, India · On site · Part time",
    period: "Nov 2025 to Mar 2026",
    summary:
      "Active member of the Robotics Club Cybersecurity Department, participating in cybersecurity workshops, technical discussions, and collaborative learning activities while contributing to club initiatives.",
    kind: "work",
  },
  {
    role: "B.Tech, Computer Science (AI & Robotics)",
    org: "Vellore Institute of Technology",
    meta: "Chennai, Tamil Nadu, India",
    period: "Jul 2025 to Present",
    summary:
      "Undergraduate degree specialising in artificial intelligence and robotics.",
    current: true,
    kind: "education",
  },
];

export type Skill = {
  name: string;
  /**
   * Self assessed confidence, 0 to 100, rendered as a segmented XP bar.
   * These are estimates, not measurements: tune them to taste.
   */
  level: number;
};

export type SkillGroup = {
  title: string;
  blurb: string;
  icon: "ai" | "web" | "data" | "systems";
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "AI & Architecture",
    blurb: "Multi agent architectures, neural networks, and distributed systems.",
    icon: "ai",
    skills: [
      { name: "Multi Agent Systems", level: 85 },
      { name: "Python", level: 90 },
      { name: "Graph Neural Networks", level: 75 },
      { name: "Agentic Architecture", level: 85 },
      { name: "Distributed Systems", level: 80 },
      { name: "Vector Search & RAG", level: 80 },
      { name: "PyTorch", level: 70 },
    ],
  },
  {
    title: "Frontend",
    blurb: "Interfaces that stay fast and feel considered.",
    icon: "web",
    skills: [
      { name: "React 19", level: 90 },
      { name: "Next.js", level: 85 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML5 Canvas", level: 80 },
      { name: "Web Audio API", level: 75 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    title: "Backend & Systems",
    blurb: "Real time communication, APIs, and persistence.",
    icon: "data",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "FastAPI", level: 80 },
      { name: "Socket.IO & WebSockets", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "MongoDB", level: 80 },
      { name: "SQL & MySQL", level: 75 },
    ],
  },
  {
    title: "Hardware & Tools",
    blurb: "Hardware microcontrollers, telemetry, and shipping infrastructure.",
    icon: "systems",
    skills: [
      { name: "ESP32 / IoT", level: 75 },
      { name: "Git & GitHub", level: 90 },
      { name: "Linux", level: 75 },
      { name: "Vercel", level: 85 },
      { name: "Cloudinary APIs", level: 80 },
      { name: "Data Analytics & Power BI", level: 80 },
      { name: "Problem Solving", level: 90 },
    ],
  },
];

export type ProjectCategory = "ai" | "web" | "hardware" | "tools";

export type Project = {
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  category: ProjectCategory;
  live?: string;
  repo?: string;
  year: string;
  accent: "pink" | "lime" | "sky" | "violet" | "amber";
  featured?: boolean;
  screenshots?: { src: string; alt: string; caption: string }[];
  highlight?: string;
};

export const projects: Project[] = [
  {
    name: "AscendIQ",
    screenshots: [
      { src: "/ascendiq-home.webp", alt: "AscendIQ landing page with the Forge Your Future Career headline and Get Started button", caption: "Landing page" },
      { src: "/ascendiq-overview.webp", alt: "AscendIQ overview showing AI skill assessment, personalized roadmaps and mentor guidance", caption: "How AscendIQ works" },
    ],
    featured: true,
    tagline: "Multi agent AI career copilot",
    description:
      "Upload a CV, state your goals, and get a full dashboard of career intelligence: skill gaps against your target role, a personalised roadmap, ATS insights, matched hackathons and internships, plus an interviewer bot that knows your history. Five specialised micro agents run in parallel: resume/ATS, skills, roadmap, opportunities, and interviews, orchestrated by a master agent with a fault tolerant fallback engine so the dashboard reliably renders even if an individual agent fails.",
    stack: ["FastAPI", "React", "MongoDB", "Multi Agent Systems", "Python"],
    category: "ai",
    live: "https://ascend-iq-mu.vercel.app",
    repo: "https://github.com/CraxCurl/AscendIQ",
    year: "2026",
    accent: "pink",
    highlight: "Round 2 · Faraway Hackathon",
  },
  {
    name: "Pixel Heist",
    screenshots: [
      { src: "/heist-waiting.webp", alt: "Pixel Heist waiting for the organizer to upload an image", caption: "Waiting room" },
      { src: "/heist-answer.webp", alt: "Pixel Heist revealing the answer with confetti and elapsed time", caption: "Answer reveal" },
    ],
    tagline: "Live image trivia for TechnoVIT Expo 2026",
    description:
      "How can a host reveal clues without giving away the answer? Pixel Heist starts with a pixelated image. Each hint reveals more detail, while Socket.IO keeps the host and audience screens in sync.",
    stack: ["React 19", "Node.js", "Socket.IO", "HTML5 Canvas", "Cloudinary", "WebSockets"],
    category: "web",
    live: "https://pixel-heist-steel.vercel.app",
    repo: "https://github.com/CraxCurl/Pixel-Heist",
    year: "2026",
    accent: "lime",
    highlight: "TechnoVIT Expo 2026",
  },
  {
    name: "AC Feud",
    screenshots: [
      { src: "/ac-feud-1.webp", alt: "AC Feud landing page with the Play the Feud invitation for the Android Club expo", caption: "Game lobby" },
      { src: "/ac-feud-2.webp", alt: "AC Feud team name form with instructions for joining a match", caption: "Join a team" },
    ],
    tagline: "Real time multiplayer game show platform",
    description:
      "Built for Club Expo 2026 at VIT Chennai. A full stack live multiplayer game show inspired by Family Feud for campus audiences. Features instant mobile browser buzzers via QR code, real time bidirectional WebSocket synchronization between host and stage screens, programmatic Web Audio sound synthesis, and custom survey management.",
    stack: ["React 19", "Node.js", "Socket.IO", "Web Audio API", "WebSockets"],
    category: "tools",
    live: "https://acfeud.vercel.app",
    repo: "https://github.com/CraxCurl/FamilyFeud",
    year: "2026",
    accent: "amber",
    highlight: "Club Expo 2026",
  },
  {
    name: "GraphGuard AI",
    tagline: "Real time graph fraud detection",
    description:
      "A transaction monitoring system using graph neural networks to surface mule networks, rapid fund flows, and laundering patterns across payment channels, featuring explainable risk scores, cross border analysis, privacy safe intelligence sharing, and automated compliance reporting.",
    stack: ["Graph Neural Networks", "Python", "PyTorch", "NetworkX", "FinTech"],
    category: "ai",
    repo: "https://github.com/CraxCurl/GraphGuard-AI",
    year: "2026",
    accent: "sky",
    highlight: "GNN",
  },
  {
    name: "Sahayak",
    tagline: "Intelligent web accessibility extension",
    description:
      "An intelligent web accessibility extension that adapts website interfaces in real time, simplifying complex workflows, assisting intelligently with multi step forms, and enhancing DOM ergonomics on the fly to make web applications usable for everyone.",
    stack: ["TypeScript", "Browser Extension", "DOM Mutation API", "Python"],
    category: "ai",
    repo: "https://github.com/CraxCurl/Sahayak",
    year: "2026",
    accent: "violet",
    highlight: "Accessibility",
  },
  {
    name: "ResQLink",
    tagline: "IoT emergency alert system",
    description:
      "Connects an ESP32 microcontroller to a responsive web dashboard to fire emergency SOS alerts with live GPS coordinates to registered contacts the moment triggered, built with real time telemetry, cloud relays, and interactive location tracking.",
    stack: ["ESP32", "C++", "IoT Telemetry", "GPS", "WebSockets"],
    category: "hardware",
    repo: "https://github.com/CraxCurl/ResQLink",
    year: "2026",
    accent: "amber",
    highlight: "Hardware",
  },
  {
    name: "ACMURDLE",
    screenshots: [
      { src: "/acmurdle-1.webp", alt: "ACMURDLE investigation dossier with team registration waiting for the host", caption: "Investigator lobby" },
    ],
    tagline: "Interactive mystery investigation platform",
    description:
      "Built for the Agent Arena event at Android Club VITC. An interactive murder mystery web application where participants review case files, analyze clues, interrogate logic detectives, and submit crime deductions in real time.",
    stack: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
    category: "web",
    live: "https://acmurdle.vercel.app",
    repo: "https://github.com/CraxCurl/MurderMystery",
    year: "2026",
    accent: "violet",
    highlight: "Agent Arena 2026",
  },
  {
    name: "Acadly",
    screenshots: [
      { src: "/acadly-1.webp", alt: "Acadly welcome screen with teacher and student access options", caption: "Role selection" },
      { src: "/acadly-2.webp", alt: "Acadly teacher login for classroom sessions and attendance", caption: "Teacher sign-in" },
    ],
    tagline: "Real time classroom ecosystem",
    description:
      "Teachers get QR attendance, Excel registry uploads and doubt resolution with image support; students mark presence and send private queries from mobile. Adds targeted announcements on top of a streamlined UI for both sides of the classroom.",
    stack: ["React", "Node.js", "QR Attendance", "WebSockets", "REST APIs"],
    category: "web",
    live: "https://acadlyfr.vercel.app",
    repo: "https://github.com/CraxCurl/AcadlyFr",
    year: "2026",
    accent: "sky",
  },
  {
    name: "RC Swarm Drone",
    screenshots: [
      { src: "/rc-swarm-1.webp", alt: "Offline SWAMP fleet overview with Wi-Fi and USB connection options", caption: "Fleet · local preview" },
      { src: "/rc-swarm-2.webp", alt: "SWAMP setup guide for connecting a drone fleet in the local interface", caption: "Setup · local preview" },
    ],
    tagline: "Autonomous swarm drone coordination & FPV ground station",
    description:
      "Interdisciplinary IDP project developing an autonomous drone swarm coordination engine, FPV ground control station, computer vision pipeline, and UDP flight telemetry decoder.",
    stack: ["Python", "FastAPI", "OpenCV", "ESP32", "WebSockets"],
    category: "hardware",
    live: "https://rc-swamp.vercel.app",
    repo: "https://github.com/CraxCurl/RC-Swamp",
    year: "2026",
    accent: "lime",
  },
  {
    name: "EventHub Scraper",
    screenshots: [
      { src: "/eventhub-1.webp", alt: "VITC Event Radar home page showing campus event totals", caption: "Event Radar" },
      { src: "/eventhub-2.webp", alt: "Campus event cards alongside search, category, fee and date filters", caption: "Browse events" },
    ],
    tagline: "Modern glassmorphic VIT EventHub scraper & portal",
    description:
      "Scrapes and consolidates VIT Chennai EventHub listings into a responsive glassmorphic dashboard with live sync, category filters, calendar export, and search.",
    stack: ["Node.js", "Express", "Cheerio", "JavaScript", "HTML & CSS"],
    category: "tools",
    live: "https://event-hub-scrapper.vercel.app",
    repo: "https://github.com/CraxCurl/EventHubScrapper",
    year: "2026",
    accent: "violet",
  },
  {
    name: "AgriX",
    screenshots: [
      { src: "/agrix-1.webp", alt: "AgriX smart farming sign-in screen with a sandbox login option", caption: "Farm sign-in" },
      { src: "/agrix-2.webp", alt: "AgriX account creation form with preferred language selection", caption: "Registration" },
    ],
    tagline: "Weather and crop health for farmers",
    description: "Combines local rain forecasts with irrigation advice. Farmers can upload a leaf photo to check for possible diseases and review the model’s confidence alongside suggested next steps.",
    stack: ["JavaScript", "AI", "Weather APIs"],
    category: "ai",
    live: "https://agri-x-ten.vercel.app",
    repo: "https://github.com/CraxCurl/AgriX",
    year: "2026",
    accent: "lime",
  },
  {
    name: "Text to Animate",
    tagline: "A prompt-to-video prototype",
    description: "A browser interface for describing a scene in plain language, starting a video generation request and tracking the loading state.",
    stack: ["JavaScript", "HTML", "CSS"],
    category: "tools",
    repo: "https://github.com/CraxCurl/TEXT-TO-ANIMATE",
    year: "2025",
    accent: "amber",
  },
  {
    name: "Smart Irrigation",
    screenshots: [
      { src: "/irrigation-1.webp", alt: "Plant Pilot sign-in screen for garden management", caption: "Plant Pilot sign-in" },
    ],
    tagline: "IoT soil moisture & automated telemetry",
    description:
      "Automated irrigation monitoring dashboard integrating soil moisture thresholds, relay controls, and sensor state telemetry for smart resource management.",
    stack: ["IoT Telemetry", "HTML", "JavaScript", "Hardware Relays"],
    category: "hardware",
    live: "https://smart-irrigation-liard.vercel.app",
    repo: "https://github.com/CraxCurl/Smart-Irrigation",
    year: "2026",
    accent: "sky",
  },
  {
    name: "VBridge",
    screenshots: [
      { src: "/vbridge-1.webp", alt: "VBridge landing page with Windows and Android download options", caption: "Audio relay" },
      { src: "/vbridge-2.webp", alt: "VBridge setup steps for pairing a phone with a Windows audio server", caption: "Setup guide" },
    ],
    tagline: "Ultra low latency audio relay & mixing system",
    description:
      "Real time audio bridge streaming uncompressed 48 kHz stereo audio from Android to a Windows PC and Bluetooth earbuds over Wi Fi UDP with WASAPI low latency rendering.",
    stack: ["Windows WASAPI", "Python", "Android", "UDP Sockets", "Vanilla JS"],
    category: "tools",
    live: "https://vbridge.vercel.app",
    repo: "https://github.com/CraxCurl/VBridge",
    year: "2026",
    accent: "pink",
  },
];

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export type Achievement = {
  title: string;
  org: string;
  period: string;
  description: string;
  stat?: string;
};

export const achievements: Achievement[] = [
  {
    title: "GSSoC'26 Contributor / Mentee",
    org: "GirlScript Summer of Code: Open Source + AI/Agents Track",
    period: "May 2026",
    stat: "35,000+",
    description:
      "Selected from over 35,000 applicants for the Open Source + AI/Agents track, contributing to impactful open source projects across Python, JavaScript, Node.js and Java.",
  },
  {
    title: "Faraway Hackathon: Round 2",
    org: "AscendIQ · Multi agent AI career copilot",
    period: "Aug 2026",
    stat: "Round 2",
    description:
      "Advanced to Round 2 with a five agent career intelligence platform built alongside a team of four, deployed and demo ready.",
  },
  {
    title: "Full Stack Development (MERN)",
    org: "NIELIT, Lucknow",
    period: "Aug 2026",
    stat: "90 hrs",
    description:
      "Completed a six week, 90 hour summer training covering the full MERN stack, REST APIs, and both MySQL and MongoDB.",
  },
];

export const stats = [
  { value: projects.length, label: "Projects" },
  { value: projects.filter(project => project.live).length, label: "Demo links" },
  { value: skillGroups.flatMap(group => group.skills).length, label: "Skills" },
  { value: "2", label: "Campus clubs" },
];

export const contact = {
  heading: "Let us build something",
  lead: "Open to internships, collaborations and interesting problems. Send a message below and it lands straight in my inbox, and you will get a copy back confirming it went through.",
} as const;

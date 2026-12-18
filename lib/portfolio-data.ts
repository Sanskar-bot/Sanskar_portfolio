// ─── Central portfolio data for Sanskar Phougat ───
// Edit this file to update content across the entire site.
// Last updated: 19 Dec 2026.

// ────────────────────────────── Profile ──────────────────────────────

export const profile = {
  name: 'Sanskar Phougat',
  handle: '@sanskarphougat',
  role: 'Software Engineer — Backend, Security & AI',
  tagline: "I build things that work, then make sure they can't be broken.",
  location: 'Noida, India',
  available: true,
  status: 'Open to SDE roles (graduating 2027)',
  bio: "I'm a final-year Electronics and Communication Engineering student at JIIT Noida who prefers building software to reading about it. I work mostly on backend systems with a strong security focus: I design APIs, databases and deployment pipelines, and I treat encryption, access control and testing as part of the design from day one. My latest project, Gatepass, is a live event-ticket booking system (FastAPI, PostgreSQL, React) built test-first, where a 20-thread test exposed a race that oversold seats and a single conditional UPDATE fixed it. MedVault, my zero-trust medical records platform, stores only ciphertext and turns Hindi/English doctor dictation into grounded draft notes. I'm a Claude Certified Developer (Foundations), I keep a public daily learning log, and I teach cryptography, Python/Git and networking workshops at my college. I'm looking for an SDE role where I can keep building reliable, secure software.",
  resumeFilename: 'Sanskar_Phougat.pdf',
  email: 'sanskarphougat34@gmail.com',
  links: {
    github: 'https://github.com/Sanskar-bot',
    linkedin: 'https://www.linkedin.com/in/sanskar-phougat',
    tryhackme: 'https://tryhackme.com/p/Sanskar2003',
    leetcode: 'https://leetcode.com/u/Sanskar_Phougat/',
    resume: '/Sanskar_Phougat.pdf',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=sanskarphougat34@gmail.com',
    credly: 'https://www.credly.com/badges/2ff97e1c-e017-44cf-bd28-08f6d64c0b6d',
  },
};

// ────────────────────────────── Education ──────────────────────────────

export type Education = {
  degree: string;
  institution: string;
  date: string;
  coursework: string[];
};

export const education: Education = {
  degree: 'B.Tech, Electronics and Communication Engineering',
  institution: 'Jaypee Institute of Information Technology (JIIT), Noida',
  date: 'Aug 2023 – Jun 2027 (expected)',
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Operating Systems',
    'DBMS',
    'Computer Networks',
    'Telecom Systems (OFDM, CDMA capacity, power delay profiles)',
    'Verilog & VHDL',
    'VLSI Design',
  ],
};

// ────────────────────────────── Experience ──────────────────────────────

export type ExperienceItem = {
  title: string;
  org: string;
  date: string;
  bullets: string[];
};

export const experience: ExperienceItem[] = [
  {
    title: 'Research Intern',
    org: 'CyberPeace Foundation (Research Wing), New Delhi',
    date: 'May 2026 – Jul 2026',
    bullets: [
      'Wrote cybersecurity research and awareness material: a fundamentals presentation (NIST, ISO/IEC 27001, CERT-In frameworks), a case study of the 2022 AIIMS Delhi ransomware attack, and a presentation on the OSI model and network protocols, written for non-technical readers.',
      'Shipped two browser tools end to end: PassGuard, an offline password-strength analyzer (live on Vercel), and Clarifact, an AI fact-checking extension (live on Render).',
      'Built the E2E Encryption Attack Lab as an assignment: a three-act man-in-the-middle demo showing why encryption without key verification is not enough.',
      'Researched the growing threat to medical data; the findings shaped the design of MedVault.',
      'Reported progress to mentors weekly and monthly, and documented my learning daily in a public GitHub log (Daily-Learnings).',
    ],
  },
];

// ────────────────────────────── Journey / Timeline ──────────────────────────────

export type JourneyItem = {
  title: string;
  org: string;
  date: string;
  description: string;
  placeholder: boolean;
};

export const journey: JourneyItem[] = [
  {
    title: 'Started B.Tech at JIIT Noida',
    org: 'Jaypee Institute of Information Technology',
    date: '2023',
    description:
      'Started my Electronics and Communication Engineering journey at JIIT Noida. Began exploring programming, computer science fundamentals, and the intersection of hardware and software.',
    placeholder: false,
  },
  {
    title: 'Technical Head — AI Tronics Society',
    org: 'JIIT Noida',
    date: 'Aug 2023 – Present',
    description:
      'Took on technical leadership at the AI Tronics Society: teaching Python, Git and DSA workshops to 100+ students, running a 2-day Applied Cryptography workshop and three networking workshops, and mentoring peer projects.',
    placeholder: false,
  },
  {
    title: 'Joined MCR — Robotics Hub',
    org: 'Microcontroller Based Systems & Robotics Hub, JIIT Noida',
    date: 'Jul 2024',
    description:
      'Joined MCR as a Technical Volunteer, working with the club that brings microcontrollers and robotics to students on campus.',
    placeholder: false,
  },
  {
    title: 'Exploring Cybersecurity',
    org: 'Self-directed Learning',
    date: '2024 – 2025',
    description:
      'My interest expanded towards cybersecurity, networking, cryptography, and secure system design. Reached the top 15% on TryHackMe, earned the Google Cybersecurity Certificate, and started building MedVault and PhishingCheck4U.',
    placeholder: false,
  },
  {
    title: 'Treasurer — MCR',
    org: 'Microcontroller Based Systems & Robotics Hub, JIIT Noida',
    date: 'Jun 2025 – May 2026',
    description:
      'Moved up from volunteer to Treasurer of MCR, handling the club’s finances for a full year.',
    placeholder: false,
  },
  {
    title: 'Research Intern — CyberPeace Foundation',
    org: 'CyberPeace Foundation (Research Wing), New Delhi',
    date: 'May 2026 – Jul 2026',
    description:
      'Wrote cybersecurity research for non-technical readers and shipped two live browser tools, PassGuard and Clarifact, plus the E2E Encryption Attack Lab.',
    placeholder: false,
  },
  {
    title: 'Claude Certified Developer & Gatepass',
    org: 'Anthropic · Incubyte TDD Kata',
    date: 'Dec 2026',
    description:
      'Earned the Claude Certified Developer – Foundations certification from Anthropic, then shipped Gatepass: a live, test-first event-ticket booking system with 149 backend tests at 99% coverage.',
    placeholder: false,
  },
  {
    title: 'Building, Learning & Exploring',
    org: 'Current Focus',
    date: '2026 – Present',
    description:
      'Deepening backend and security engineering, building AI-powered applications with strong grounding and evaluation habits, and preparing for software engineering roles.',
    placeholder: false,
  },
];

// ────────────────────────────── Tech Stack ──────────────────────────────

export type TechItem = {
  name: string;
  blurb: string;
  metric: string | null;
  metricLabel: string | null;
};

export type TechCategory = {
  index: string;
  label: string;
  items: TechItem[];
};

export const techCategories: TechCategory[] = [
  {
    index: '#01',
    label: 'Languages',
    items: [
      { name: 'Python', blurb: 'Backend APIs, security tooling, automation', metric: null, metricLabel: null },
      { name: 'SQL', blurb: 'Schema design, indexing, query-plan tuning', metric: null, metricLabel: null },
      { name: 'TypeScript', blurb: 'React frontends, Node backends, crypto core', metric: null, metricLabel: null },
      { name: 'JavaScript', blurb: 'Browser extensions, Node.js, Express', metric: null, metricLabel: null },
      { name: 'Java', blurb: 'Spring Boot APIs, OOP, Kafka', metric: null, metricLabel: null },
      { name: 'C / C++', blurb: 'DSA, competitive programming, embedded coursework', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#02',
    label: 'Backend & Frameworks',
    items: [
      { name: 'FastAPI', blurb: 'Gatepass and PhishingCheck4U APIs', metric: null, metricLabel: null },
      { name: 'Flask', blurb: 'MedVault backend, SecureStream', metric: null, metricLabel: null },
      { name: 'SQLAlchemy & Alembic', blurb: 'Repositories and migrations (Gatepass)', metric: null, metricLabel: null },
      { name: 'Node.js / Express', blurb: 'Clarifact and VaultZero backends', metric: null, metricLabel: null },
      { name: 'Spring Boot', blurb: 'Java REST APIs, modular service layers', metric: null, metricLabel: null },
      { name: 'React', blurb: 'Gatepass frontend, this portfolio', metric: null, metricLabel: null },
      { name: 'Next.js & Tailwind CSS', blurb: 'This portfolio, with Framer Motion', metric: null, metricLabel: null },
      { name: 'Chrome Extensions (MV3)', blurb: 'PassGuard and Clarifact', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#03',
    label: 'Databases & DevOps',
    items: [
      { name: 'PostgreSQL', blurb: 'Primary DB: indexing, pooling, conditional updates', metric: null, metricLabel: null },
      { name: 'Prisma & GraphQL', blurb: 'VaultZero data layer and API', metric: null, metricLabel: null },
      { name: 'MongoDB / MySQL', blurb: 'Document and relational stores', metric: null, metricLabel: null },
      { name: 'Docker', blurb: 'Containerised deployments', metric: null, metricLabel: null },
      { name: 'GitHub Actions', blurb: 'CI/CD on every push: lint, tests, builds', metric: null, metricLabel: null },
      { name: 'AWS', blurb: 'EC2 deployment, Bedrock for LLM calls', metric: null, metricLabel: null },
      { name: 'Vercel · Render · Neon', blurb: 'Live hosting for Gatepass, PassGuard, Clarifact', metric: null, metricLabel: null },
      { name: 'Git & GitHub', blurb: 'Version control, pull requests, open source', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#04',
    label: 'Security & Testing',
    items: [
      { name: 'Applied Cryptography', blurb: 'RSA, AES-GCM, Argon2id, PBKDF2, TLS', metric: null, metricLabel: null },
      { name: 'Secure Coding', blurb: 'Access control, IDOR fixes, input validation, OWASP Top 10', metric: null, metricLabel: null },
      { name: 'pytest', blurb: '149 tests on Gatepass, 200+ on MedVault', metric: null, metricLabel: null },
      { name: 'Vitest', blurb: '39 frontend tests on Gatepass', metric: null, metricLabel: null },
      { name: 'Email Threat Analysis', blurb: 'SPF, DKIM, DMARC, OSINT lookups', metric: null, metricLabel: null },
      { name: 'Wireshark · Burp Suite · mitmproxy', blurb: 'Traffic analysis and interception', metric: null, metricLabel: null },
      { name: 'Linux & Bash', blurb: 'Day-to-day tooling and scripting', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#05',
    label: 'AI & LLMs',
    items: [
      { name: 'Prompt Engineering', blurb: 'Temperature 0, JSON-only output, tested on 1,000+ cases', metric: null, metricLabel: null },
      { name: 'Grounding Checks', blurb: 'Drop any LLM value not found in the source text', metric: null, metricLabel: null },
      { name: 'LLM Integration', blurb: 'AWS Bedrock (Clarifact), Ollama local LLM (MedVault)', metric: null, metricLabel: null },
      { name: 'Speech-to-Text', blurb: 'Faster-Whisper, Hindi/English dictation', metric: null, metricLabel: null },
      { name: 'Claude Code', blurb: 'Daily driver for agentic, test-first development', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#06',
    label: 'Claude Platform (Certified)',
    items: [
      { name: 'Claude API', blurb: 'Messages API, streaming, tool use, prompt caching, Batches', metric: null, metricLabel: null },
      { name: 'Model Context Protocol', blurb: 'Tools, resources, prompts, transports', metric: null, metricLabel: null },
      { name: 'Agents & Workflows', blurb: 'Tool-use loops, subagents, Agent SDK, hooks', metric: null, metricLabel: null },
      { name: 'Context Engineering', blurb: 'Structured output, validation, compaction', metric: null, metricLabel: null },
      { name: 'AI Security', blurb: 'Prompt injection defense, least privilege, secrets', metric: null, metricLabel: null },
    ],
  },
  {
    index: '#07',
    label: 'Familiar / Coursework',
    items: [
      { name: 'Apache Kafka', blurb: 'Producers and consumers (project level)', metric: null, metricLabel: null },
      { name: 'TensorFlow & OpenCV', blurb: 'Image classification (one project)', metric: null, metricLabel: null },
      { name: 'TCP/IP & Packet Tracer', blurb: 'Networking fundamentals, Cisco labs', metric: null, metricLabel: null },
      { name: 'Embedded C & Verilog/VHDL', blurb: 'Coursework projects', metric: null, metricLabel: null },
      { name: 'AWS S3 / RDS / Lambda', blurb: 'Learning', metric: null, metricLabel: null },
    ],
  },
];

// ────────────────────────────── Featured Projects ──────────────────────────────

export type Project = {
  name: string;
  catchphrase: string;
  description: string;
  tags: string[];
  ticketNo: string;
  screenshot: string | null;
  link: string | null;
  liveUrl?: string | null;
};

const featured: Omit<Project, 'ticketNo'>[] = [
  {
    name: 'Gatepass',
    catchphrase: 'Twenty buyers, five seats, zero oversells.',
    description:
      'Event-ticket booking system built test-first for Incubyte’s TDD kata: JWT auth, event search with URL filters, booking and cancelling, and admin event management. A test firing 20 simultaneous bookings at a 5-seat event sold up to 11 tickets; one conditional UPDATE fixed it. Layered design, money as Decimal, 149 pytest tests (99% coverage) + 39 Vitest tests, CI on every push. I planned, designed and directed it; AI coding agents (Claude) wrote most of the code under my written test-first rules.',
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'React', 'TypeScript', 'pytest', 'Vitest', 'GitHub Actions'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/gatepass',
    liveUrl: 'https://gatepass-three-pi.vercel.app',
  },
  {
    name: 'MedVault',
    catchphrase: 'Your health data, your keys, your control.',
    description:
      'Zero-trust medical records platform: client-side RSA-4096 + AES-256-GCM so the server only ever stores ciphertext, with consent-based, time-limited doctor access and audit logs. Hindi/English voice dictation (Faster-Whisper + a local LLM) drafts notes, and a grounding check drops anything not in the transcript. 25 security issues fixed (including an IDOR), 200+ pytest tests, query latency cut 42%, deployed on AWS EC2 with Docker and CI/CD.',
    tags: ['Python', 'Flask', 'PostgreSQL', 'Faster-Whisper', 'Ollama', 'Docker', 'AWS EC2', 'pytest'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/medical-data-decentralisation',
    liveUrl: null,
  },
  {
    name: 'PassGuard',
    catchphrase: 'Know how fast your password falls, before an attacker does.',
    description:
      'Fully offline password-strength extension for Chrome, Firefox and Edge: entropy scoring, trie-based wordlist search with leet-speak normalization, keyboard-walk detection, and a personalized attack engine in a Web Worker. Generates context-aware passwords and Diceware passphrases, and checks breaches with HaveIBeenPwned k-anonymity so only a hash prefix leaves the device.',
    tags: ['JavaScript', 'Manifest V3', 'Web Workers', 'Shadow DOM', 'CSP'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/PassGuard',
    liveUrl: 'https://passguard-two.vercel.app',
  },
  {
    name: 'Clarifact',
    catchphrase: 'Select any text. Get the truth.',
    description:
      'AI fact-checking Chrome extension. Select text on any webpage and get a verdict (Supported, Inconclusive or Contradicted) with sources in a sidebar. The Express backend searches the web, scrapes and scores sources, then asks an LLM on AWS Bedrock. Prompts and outputs refined across 1,000+ test cases.',
    tags: ['Node.js', 'Express', 'Chrome Extension', 'AWS Bedrock', 'Render'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/clarifact',
    liveUrl: 'https://clarifact-web.onrender.com',
  },
  {
    name: 'PhishingCheck4U',
    catchphrase: 'Expose the phish before it hooks you.',
    description:
      'Transparent phishing risk-scoring API with 15 rules (SPF, DKIM, DMARC, Reply-To mismatch, spoofed names, risky attachments), enriched with WHOIS, AbuseIPDB and VirusTotal lookups. Every verdict explains why. About 90% accuracy on 500 samples; false positives cut 23%.',
    tags: ['Python', 'FastAPI', 'SQL'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/PhishingCheck4U',
    liveUrl: null,
  },
  {
    name: 'VaultZero',
    catchphrase: 'Zero knowledge. Zero excuses.',
    description:
      'Zero-knowledge password manager: a TypeScript crypto core (Argon2id key derivation, AES-256-GCM) shared by the browser-extension and mobile clients, behind a Node/Express/Prisma REST API with a GraphQL layer on top.',
    tags: ['TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'GraphQL', 'Argon2id'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/VaultZero',
    liveUrl: null,
  },
  {
    name: 'E2E Encryption Attack Lab',
    catchphrase: 'Encryption alone is not enough.',
    description:
      'Three-act man-in-the-middle demo: an attacker reads an encrypted chat after swapping RSA keys, then loses access once fingerprint verification ends the session. Built as a CyberPeace Foundation assignment.',
    tags: ['Python', 'RSA', 'AES-GCM', 'mitmproxy', 'Wireshark', 'Burp Suite'],
    screenshot: null,
    link: 'https://github.com/Sanskar-bot/E2E-Encryption-Attack-Lab',
    liveUrl: null,
  },
  {
    name: 'SecureStream',
    catchphrase: 'Every frame encrypted, every stream verified.',
    description:
      'Self-hosted camera streaming with AES-128-GCM on every frame, PBKDF2-HMAC-SHA256 key derivation (100,000 iterations), served over HTTPS with a live dashboard.',
    tags: ['Python', 'Flask', 'TLS', 'AES-128-GCM'],
    screenshot: null,
    link: null,
    liveUrl: null,
  },
  {
    name: 'TaskFlow',
    catchphrase: 'Clean REST, secure auth, modular layers.',
    description:
      'REST API for users and tasks with secure authentication and flexible querying, organized into modular service layers.',
    tags: ['Java', 'Spring Boot', 'PostgreSQL'],
    screenshot: null,
    link: null,
    liveUrl: null,
  },
];

const pad = (n: number) => String(n).padStart(2, '0');

export const projects: Project[] = featured.map((p, i) => ({
  ...p,
  ticketNo: `SP-${pad(i + 1)} / ${pad(featured.length)}`,
}));

// ────────────────────────────── Smaller Projects ──────────────────────────────

export type SmallerProject = {
  title: string;
  description: string;
  link: string | null;
};

export const smallerProjects: SmallerProject[] = [
  { title: 'This Portfolio', description: 'Live at sanskar-portfolio-ashy.vercel.app (Next.js, React, TypeScript, Tailwind CSS, Framer Motion).', link: 'https://github.com/Sanskar-bot/Sanskar_portfolio' },
  { title: 'Real-Time Data Pipeline', description: 'Event-driven data processing with Apache Kafka (Java producers and consumers).', link: null },
  { title: 'Image Classification', description: 'Image classification with TensorFlow and OpenCV (Python).', link: null },
  { title: 'Embedded Firmware', description: 'Coursework: Embedded C firmware that reads and logs sensor data; a Linux kernel module in C.', link: null },
  { title: 'OOPS', description: 'Learning Python OOP by building small systems (banking, vehicles).', link: 'https://github.com/Sanskar-bot/OOPS' },
];

// ────────────────────────────── Open Source ──────────────────────────────

export type OpenSourceItem = {
  title: string;
  description: string;
  link: string;
};

export const openSource: OpenSourceItem[] = [
  {
    title: 'SigmaHQ/sigma',
    description: 'Merged pull request (documentation and bug fix) to the widely used open-source detection-rules project, revised through maintainer review.',
    link: 'https://github.com/SigmaHQ/sigma',
  },
];

// ────────────────────────────── Learning in Public ──────────────────────────────

export type LearningItem = {
  title: string;
  description: string;
  link: string | null;
};

export const learningInPublic: LearningItem[] = [
  { title: 'Daily-Learnings', description: 'A public daily log of what I study and build, committed regularly.', link: 'https://github.com/Sanskar-bot/Daily-Learnings' },
  { title: 'LeetCode Progress', description: '107 problems solved (48 Easy, 54 Medium, 5 Hard), tracked automatically.', link: 'https://github.com/Sanskar-bot/Leetcode_Progress' },
  { title: 'NeetCode Submissions', description: 'DSA solutions synced from NeetCode.', link: 'https://github.com/Sanskar-bot/neetcode-submissions' },
  { title: 'Codeforces', description: 'Active competitive programmer.', link: null },
];

// ────────────────────────────── Leadership & Teaching ──────────────────────────────

export type LeadershipItem = {
  title: string;
  org: string;
  date: string;
  bullets: string[];
};

export const leadership: LeadershipItem[] = [
  {
    title: 'Technical Head',
    org: 'AI Tronics Society, JIIT Noida',
    date: 'Aug 2023 – Present',
    bullets: [
      'Teach Python, Git and DSA workshops to 100+ students.',
      'Led a 2-day Applied Cryptography workshop for 40+ students, and three networking workshops.',
      'Mentor 8+ peer projects on system design.',
    ],
  },
  {
    title: 'Treasurer',
    org: 'MCR — Microcontroller Based Systems & Robotics Hub, JIIT Noida',
    date: 'Jun 2025 – May 2026',
    bullets: [
      'Treasurer of the campus microcontroller and robotics club for a year.',
      'Earlier Technical Volunteer (Jul 2024 – Jun 2025).',
    ],
  },
];

// ────────────────────────────── Certifications ──────────────────────────────

export type CertificationItem = {
  title: string;
  issuer: string;
  detail?: string;
  link?: string;
};

export const certifications: CertificationItem[] = [
  {
    title: 'Claude Certified Developer – Foundations (CCDV-F)',
    issuer: 'Anthropic',
    detail: 'Issued Dec 2026, valid until Dec 2027. Claude API, agents, MCP, prompt and context engineering, AI security.',
    link: 'https://www.credly.com/badges/2ff97e1c-e017-44cf-bd28-08f6d64c0b6d',
  },
  { title: 'Google Cybersecurity Certificate', issuer: 'Google', detail: '2024' },
  { title: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services' },
  { title: 'Salesforce Trailhead Hiker', issuer: 'Salesforce', detail: '3,075+ Trailhead points' },
  { title: 'TryHackMe — Top 15% Globally', issuer: 'TryHackMe', detail: '40+ labs and rooms completed (networking, cryptography, Linux, security)', link: 'https://tryhackme.com/p/Sanskar2003' },
  { title: '107 LeetCode Problems Solved', issuer: 'LeetCode', detail: '48 Easy · 54 Medium · 5 Hard (Nov 2026); active on Codeforces', link: 'https://leetcode.com/u/Sanskar_Phougat/' },
  { title: 'Jr Penetration Tester Path', issuer: 'TryHackMe', detail: 'In progress' },
  { title: 'Web Security Academy', issuer: 'PortSwigger', detail: 'In progress' },
];

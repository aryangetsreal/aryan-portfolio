import { assetUrl } from '../lib/assetUrl';

export type MechanicalPartId = 'cockpit' | 'fairing' | 'engine' | 'brakes' | 'gearbox';

export interface CameraTargetSpec {
  x: number;
  y: number;
  z: number;
  detachX: number;
  detachY: number;
  detachZ: number;
}

export interface ProjectEntry {
  id: string;
  number: string;
  name: string;
  tagline: string;
  problem: string;
  built: string;
  technologies: string[];
  stage: string;
  stageBadge:
    | 'SHIPPED BUILD'
    | 'TEAM PROTOTYPE'
    | 'SYSTEM ENGINE'
    | 'FINALIST BUILD'
    | 'EXPERIMENTAL v0.1.2';
  contribution: string;
  contributionType: 'Solo Build' | 'Team Build' | 'Collaborative Build';
  repoUrl?: string;
  repoLabel: string;
  isPrivateRepo?: boolean;
  highlights: { label: string; value: string }[];
  // Motorcycle component mapping
  partId: MechanicalPartId;
  componentName: string;
  componentCode: string;
  componentRole: string;
  componentConnection: string;
  partImage: string;
  cameraTarget: CameraTargetSpec;
}

export interface SkillItem {
  name: string;
  category: 'programming' | 'tooling' | 'exploration';
  status: 'ESTABLISHED CORE' | 'DAILY TOOLING' | 'ACTIVE EXPLORATION';
  context: string;
}

export interface MilestoneEntry {
  sector: string;
  title: string;
  organization: string;
  timeframe: string;
  role: string;
  scope: 'Team Achievement' | 'Outreach & Operations' | 'Hackathon Sprint';
  summary: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME', code: '00' },
  { id: 'about', label: 'ABOUT', code: '01' },
  { id: 'arsenal', label: 'ARSENAL', code: '02' },
  { id: 'projects', label: 'MACHINE', code: '03' },
  { id: 'milestones', label: 'MILESTONES', code: '04' },
  { id: 'contact', label: 'CONTACT', code: '05' },
] as const;

export const ABOUT_CYCLE = [
  { code: '01', label: 'LEARN', detail: 'Deconstruct fundamentals before reaching for abstractions.' },
  { code: '02', label: 'EXPERIMENT', detail: 'Prototype fast, test hypotheses, and inspect edge cases.' },
  { code: '03', label: 'BUILD', detail: 'Ship cohesive systems across native, backend, and web.' },
  { code: '04', label: 'IMPROVE', detail: 'Refactor bottlenecks, sharpen precision, repeat.' },
] as const;

export const ESTABLISHED_SKILLS: SkillItem[] = [
  {
    name: 'Python',
    category: 'programming',
    status: 'ESTABLISHED CORE',
    context: 'Config validation engines, privacy pipelines, FastAPI services, and test suites.',
  },
  {
    name: 'JavaScript',
    category: 'programming',
    status: 'ESTABLISHED CORE',
    context: 'Interactive web interfaces, client workflows, and TypeScript-backed frontends.',
  },
  {
    name: 'Swift',
    category: 'programming',
    status: 'ESTABLISHED CORE',
    context: 'Native macOS applications with Swift 6, SwiftUI, and AppKit floating overlays.',
  },
  {
    name: 'Git',
    category: 'tooling',
    status: 'DAILY TOOLING',
    context: 'Branching workflows, pull-request reviews, and collaborative version history.',
  },
  {
    name: 'GitHub',
    category: 'tooling',
    status: 'DAILY TOOLING',
    context: 'Repository hosting, issue tracking, collaborative merges, and static releases.',
  },
  {
    name: 'Visual Studio Code',
    category: 'tooling',
    status: 'DAILY TOOLING',
    context: 'Primary multi-language development environment and debugging workspace.',
  },
];

export const EXPLORATION_AREAS: SkillItem[] = [
  {
    name: 'Artificial Intelligence',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Applying model capabilities to practical workflows with deterministic fallbacks.',
  },
  {
    name: 'LLMs & AI Agents',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Tool-use orchestration, developer agent workflows, and quota-aware monitoring.',
  },
  {
    name: 'Local LLM Workflows',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Integrating local CLI sessions, hooks, and offline-first tooling.',
  },
  {
    name: 'Automation',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Hook-driven status collectors, scripted builds, and verification harnesses.',
  },
  {
    name: 'API Development',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'REST endpoints, structured schema validation, and client-server contracts.',
  },
  {
    name: 'Native macOS Development',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Non-activating NSPanels, menu-bar status items, and Liquid Glass surfaces.',
  },
  {
    name: 'Language Engineering',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Custom syntax configuration schemas, prefix rules, and parser foundations.',
  },
  {
    name: 'NLP & Text Processing',
    category: 'exploration',
    status: 'ACTIVE EXPLORATION',
    context: 'Multilingual tokenization, pattern scrubbing, and clinical text structure.',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'limitroom',
    number: '01',
    name: 'LIMITROOM',
    tagline: 'Native macOS floating gauge & menu-bar overlay for AI coding-tool usage limits.',
    problem:
      'Checking remaining session and weekly quota across Codex CLI, Claude Code, and Antigravity normally requires interrupting work to run terminal commands or open separate dashboards.',
    built:
      'A lightweight native macOS accessory app built with Swift 6, SwiftUI, and AppKit. Features a draggable floating gauge (NSPanel) that remembers its screen placement, springs open into a 286 × 245 pt Liquid Glass (macOS 26+) or frosted-glass panel, and reads local Codex Stop hooks, Claude Code statusLine output, and Antigravity quota snapshots.',
    technologies: ['Swift 6', 'SwiftUI', 'AppKit', 'macOS 14+', 'Codex Hooks', 'Claude StatusLine'],
    stage: 'Working native macOS build with local .app packaging and demo mode',
    stageBadge: 'SHIPPED BUILD',
    contribution: 'Designed and developed end-to-end by Aryan Verma.',
    contributionType: 'Solo Build',
    repoLabel: 'aryangetsreal/limitroom (Private Repository)',
    isPrivateRepo: true,
    highlights: [
      { label: 'PANEL FOOTPRINT', value: '286 × 245 pt' },
      { label: 'PROVIDERS', value: 'Codex · Claude · Antigravity' },
      { label: 'SURFACE', value: 'Liquid Glass / Frosted NSPanel' },
    ],
    partId: 'cockpit',
    componentName: 'INSTRUMENT CLUSTER // COCKPIT',
    componentCode: 'ASM-01 // COCKPIT',
    componentRole: 'Monitoring, visibility & system control',
    componentConnection:
      'Just as a superbike cockpit surfaces boost, revs, and telemetry in one glance, Limitroom keeps AI coding quotas and reset windows visible without leaving your workspace.',
    partImage: assetUrl('/assets/h2r-part-cockpit.png'),
    cameraTarget: { x: 1.55, y: 0.65, z: 4.95, detachX: 0.22, detachY: 0.22, detachZ: 0.36 },
  },
  {
    id: 'veil',
    number: '02',
    name: 'VEIL (RAKSHAK)',
    tagline: 'Offline, CPU-only multilingual privacy firewall for messy hospital records.',
    problem:
      'Indian hospital exports mix English, Hindi (Devanagari), Hinglish, and regional scripts across broken CSVs, JSON, HL7 FHIR bundles, and free-text notes—exposing patient identities when shared for clinical analysis.',
    built:
      'A zero-dependency Python standard-library two-pass engine (rakshak/) that replaces PII with 50-bit HMAC-SHA256 Crockford Base32 pseudonyms (PSN-...), links records across scripts with cannot-link invariants, applies pooled-profile ARX age-band generalization, shifts dates per patient while keeping length-of-stay intact, and retains medicines, doses, vitals, and diagnoses.',
    technologies: ['Python Stdlib', 'HMAC-SHA256', 'NLP / Indic Transliteration', 'HL7 FHIR R4', 'Local Web UI'],
    stage: 'Complete offline privacy engine, Assurance 2.0 suite & local Command Center UI',
    stageBadge: 'SYSTEM ENGINE',
    contribution:
      'Collaborative engineering repository (ThatKJ/VEIL, mirrored by Aryan). Architecture and core engine were developed collaboratively; not claimed as solo work.',
    contributionType: 'Collaborative Build',
    repoUrl: 'https://github.com/ThatKJ/VEIL',
    repoLabel: 'github.com/ThatKJ/VEIL',
    highlights: [
      { label: 'RUNTIME', value: 'CPU-Only · Zero LLMs' },
      { label: 'PSEUDONYM', value: '50-bit HMAC-SHA256' },
      { label: 'SCRIPTS', value: '9 Indic & Latin Scripts' },
    ],
    partId: 'fairing',
    componentName: 'CARBON-FIBRE AERODYNAMIC FAIRING',
    componentCode: 'ASM-02 // AERO SHELL',
    componentRole: 'Shielding, protection & separating what must stay private',
    componentConnection:
      'The layered carbon fairing shields the chassis while channeling airflow cleanly. VEIL acts as a deterministic privacy shell around messy hospital records—stripping personal identifiers while preserving clinical substance.',
    partImage: assetUrl('/assets/h2r-part-fairing.png'),
    cameraTarget: { x: 1.75, y: 0.28, z: 4.95, detachX: 0.26, detachY: 0.14, detachZ: 0.42 },
  },
  {
    id: 'ayu',
    number: '03',
    name: 'AYU',
    tagline: 'Early-stage clinical decision-support prototype combining NEWS2, qSOFA, and personal baselines.',
    problem:
      'Fixed-threshold early warning scores like NEWS2 can miss slow deterioration inside normal ranges while triggering alert fatigue on patients whose chronic baselines sit near thresholds.',
    built:
      'A FastAPI + React/TypeScript prototype that computes a 0–100 explainable risk score from NEWS2, qSOFA sepsis screening, 7-day personal baselines, 3-hour trends, missed medications, and symptoms—with English/Hindi explanations, report/slip intake, ward command views, and a patient portal.',
    technologies: ['Python', 'FastAPI', 'SQLModel', 'React', 'TypeScript', 'Google GenAI SDK', 'Recharts'],
    stage: 'Early-stage hackathon prototype evaluated on synthetic physiology — not a clinically validated diagnostic system',
    stageBadge: 'TEAM PROTOTYPE',
    contribution:
      'Built collaboratively by Team AYU (Ishan Sharma as lead, Aryan Verma, Harshit Kandpal, Vinay) for Argonyx’26 at RV University.',
    contributionType: 'Team Build',
    repoLabel: 'aryangetsreal/AYU (Private Team Repository)',
    isPrivateRepo: true,
    highlights: [
      { label: 'SCORING', value: 'NEWS2 + qSOFA + Baseline' },
      { label: 'SCOPE', value: 'Decision Support (Synthetic)' },
      { label: 'STACK', value: 'FastAPI · React · TS' },
    ],
    partId: 'engine',
    componentName: 'ENGINE MANAGEMENT & SUPERCHARGER CORE',
    componentCode: 'ASM-03 // POWERTRAIN',
    componentRole: 'Observing complex signals & interpreting system health',
    componentConnection:
      'Engine telemetry reads subtle deviations against operating baselines before failure occurs. AYU explores comparing patient vitals against their own 7-day baseline alongside NEWS2 and qSOFA concepts.',
    partImage: assetUrl('/assets/h2r-part-engine.png'),
    cameraTarget: { x: 0.22, y: 0.15, z: 4.95, detachX: -0.06, detachY: 0.14, detachZ: 0.44 },
  },
  {
    id: 'wapas',
    number: '04',
    name: 'W.A.P.A.S. NETWORK',
    tagline: 'Multi-surface UPI & card fraud warning and structured recovery workspace.',
    problem:
      'Victims of UPI and payment card fraud lose critical reporting hours across fragmented bank channels, unfamiliar RBI timelines, and unorganized screenshot/transaction evidence.',
    built:
      'A four-surface platform uniting an Android message/call checker, a Chrome warning extension, a shared Network dashboard, and a Web Recovery workspace that checks case facts against RBI recovery rules and exports complaint drafts and Evidence Capsules on AWS serverless infrastructure.',
    technologies: ['Python', 'AWS SAM / Lambda', 'DynamoDB', 'TypeScript', 'Kotlin (Android)', 'Chrome Extension'],
    stage: 'Top-10 finalist prototype (Campus to Cloud, Techfest 2026–27) tested on synthetic data',
    stageBadge: 'FINALIST BUILD',
    contribution:
      'Built by Team Caffeine (Kirtan, Ishan, Het, Aryan). Git history verifies Aryan implemented Android screenshot evidence support, Marathi/Kannada language options, and web recovery UX/responsive refinements.',
    contributionType: 'Team Build',
    repoUrl: 'https://github.com/ThatKJ/Wapas',
    repoLabel: 'github.com/ThatKJ/Wapas',
    highlights: [
      { label: 'SURFACES', value: 'Android · Chrome · Web · API' },
      { label: 'CLOUD', value: 'AWS API GW · Lambda · DynamoDB' },
      { label: 'RECOGNITION', value: 'Top 10 · IIT Bombay × AWS' },
    ],
    partId: 'brakes',
    componentName: 'DUAL-ROTOR BRAKING & SAFETY ASSEMBLY',
    componentCode: 'ASM-04 // BRAKING',
    componentRole: 'Stopping escalation & responding when something goes wrong',
    componentConnection:
      'High-performance radial calipers and drilled twin rotors deliver decisive intervention under pressure. W.A.P.A.S. intercepts suspicious fraud links and organizes post-incident evidence for bank recovery.',
    partImage: assetUrl('/assets/h2r-part-brakes.png'),
    cameraTarget: { x: 2.35, y: -0.22, z: 5.15, detachX: -0.15, detachY: 0.16, detachZ: 0.42 },
  },
  {
    id: 'syntaxlab',
    number: '05',
    name: 'SYNTAXLAB',
    tagline: 'Experimental language-engineering foundation for configurable programming syntax.',
    problem:
      'Rigid language syntax creates early friction for learners trying to grasp core computational concepts like variables, output, and assignment.',
    built:
      'An early-stage Python foundation (v0.1.2) featuring config.py and engine.py to load and strictly validate UTF-8 JSON syntax mappings (language.json). Enforces valid Python identifier rules for keywords and non-overlapping ASCII punctuation prefix constraints for operators and delimiters.',
    technologies: ['Python 3.9+', 'JSON Config Schema', 'unittest'],
    stage: 'v0.1.2 Configuration Loader Only — lexer, parser, AST, and execution engine are planned roadmap milestones',
    stageBadge: 'EXPERIMENTAL v0.1.2',
    contribution: 'Created and built by Aryan Verma.',
    contributionType: 'Solo Build',
    repoLabel: 'aryangetsreal/SyntaxLab (Private Repository)',
    isPrivateRepo: true,
    highlights: [
      { label: 'VERSION', value: 'v0.1.2 Config Loader' },
      { label: 'NEXT', value: 'Print Exec · Lexer · AST' },
      { label: 'RUNTIME', value: 'Python Stdlib Only' },
    ],
    partId: 'gearbox',
    componentName: 'GEARBOX & TRANSMISSION ASSEMBLY',
    componentCode: 'ASM-05 // GEARBOX',
    componentRole: 'Structured transformation from input to deterministic output',
    componentConnection:
      'A transmission translates raw mechanical motion through exact gear ratios into controlled output. SyntaXLab is an early foundation exploring how custom syntax mappings are validated before future parsing and execution stages.',
    partImage: assetUrl('/assets/h2r-part-gearbox.png'),
    cameraTarget: { x: -0.12, y: -0.18, z: 5.15, detachX: -0.14, detachY: 0.12, detachZ: 0.44 },
  },
];

export const MILESTONES: MilestoneEntry[] = [
  {
    sector: 'SECTOR 01',
    title: 'Campus to Cloud Hackathon — Top 10 Finalist',
    organization: 'Techfest 2026–27 · IIT Bombay × AWS',
    timeframe: '17 December 2026',
    role: 'Team Caffeine Member',
    scope: 'Team Achievement',
    summary:
      'Qualified among the top 10 teams nationwide for the offline final at IIT Bombay with W.A.P.A.S. Network, a multi-surface FinTech fraud warning and recovery workspace.',
  },
  {
    sector: 'SECTOR 02',
    title: 'Go For Gold — Outreach OC',
    organization: 'Newton School of Technology, Bengaluru',
    timeframe: '13–19 December',
    role: 'Outreach & Participant Communication',
    scope: 'Outreach & Operations',
    summary:
      'Handled outreach and participant communication for an invite-only, seven-day, on-campus ICPC-focused competitive programming workshop.',
  },
  {
    sector: 'SECTOR 03',
    title: 'Hackbriven — 24-Hour Hackathon',
    organization: 'Campus Hackathon Sprint',
    timeframe: '24-Hour Build',
    role: 'Participant',
    scope: 'Hackathon Sprint',
    summary:
      'Participated in an intensive 24-hour on-campus hackathon focused on rapid problem framing, prototyping, and team shipping under time constraints.',
  },
  {
    sector: 'SECTOR 04',
    title: 'Hacktoberfest — Outreach OC',
    organization: 'Open Source Campus Initiative',
    timeframe: 'Community Outreach',
    role: 'Outreach Organizing Committee',
    scope: 'Outreach & Operations',
    summary:
      'Supported campus outreach and community coordination to introduce peers to open-source workflows and pull-request participation.',
  },
];

export const MINDSET_STATEMENTS = [
  "DON'T JUST USE THE MACHINE. UNDERSTAND IT.",
  'IDEAS ARE CHEAP. EXECUTION IS THE ENGINE.',
  'BUILD. TEST. BREAK. UNDERSTAND. REBUILD.',
] as const;

export const CONTACT_INFO = {
  email: 'aryanverma20052005@gmail.com',
  linkedin: 'https://www.linkedin.com/in/aryan-verma-257747418',
  github: 'https://github.com/aryangetsreal',
  resume: assetUrl('/assets/Aryan-Verma-Resume.pdf'),
} as const;

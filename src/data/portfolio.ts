export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin" | "code" | "twitter" | "instagram" | "facebook" | "mail";
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  name: string;
  category: string;
  shortCategory: string;
  tagline: string;
  overview: string;
  highlights: string[];
  technologies: string[];
  shortTech: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  imagePath: string;
  artworkVariant: "marketmind" | "prago" | "velocity" | "promptly";
}

export interface SkillGroup {
  id: string;
  index: string;
  title: string;
  focusLine: string;
  summaryLines: [string, string];
  items: string[];
  icon: "frontend" | "backend" | "database" | "ai" | "problem";
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface QuickQueryItem {
  id: string;
  label: string;
  query: string;
  icon: "file" | "lightbulb" | "bot" | "calendar" | "star" | "rocket" | "mail";
}

export const SITE_CONFIG = {
  name: "Indrajit Kumar",
  shortMark: "IK",
  role: "Software Engineer",
  resumeRole: "Software Development Engineer",
  headline: "Engineering Ideas Into Intelligent Experiences.",
  supportingCopy:
    "Software Engineer focused on full-stack development, intelligent applications and building useful products from ideas.",
  location: "Jaipur, Rajasthan, India",
  shortLocation: "Jaipur, India",
  availability: "Open to SDE Roles & Internships",
  email: "indrajitkumar23541@gmail.com",
  domain: "https://indrajitkumar.me",
  resumePath: "/docs/Software_Developer_Engineer_Resume07.pdf",
  resumeFilename: "Software_Developer_Engineer_Resume07.pdf",
  portraitPath: "/images/profile-cutout.png",
  ogImagePath: "/images/profile.jpg",
  aiAvatarPath: "/images/ai-intel-avatar.webp",
  wikidataUrl: "https://www.wikidata.org/wiki/Q141880541",
  googleDevUrl: "https://g.dev/indrajitkumar",
  discordUsername: "indrajitkumar0382",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "GitHub",
    handle: "github.com/indrajitkumar23541-a11y",
    href: "https://github.com/indrajitkumar23541-a11y",
    icon: "github",
  },
  {
    label: "LinkedIn",
    handle: "in/indrajit-kumar-221284218",
    href: "https://www.linkedin.com/in/indrajit-kumar-221284218/",
    icon: "linkedin",
  },
  {
    label: "LeetCode",
    handle: "leetcode.com/u/indrajitkumar23541",
    href: "https://leetcode.com/u/indrajitkumar23541/",
    icon: "code",
  },
  {
    label: "X (Twitter)",
    handle: "@INDRAJI58504547",
    href: "https://x.com/INDRAJI58504547",
    icon: "twitter",
  },
  {
    label: "Instagram",
    handle: "@tech_arcane.wizard",
    href: "https://www.instagram.com/tech_arcane.wizard/",
    icon: "instagram",
  },
  {
    label: "Facebook",
    handle: "Indrajit Kumar",
    href: "https://www.facebook.com/profile.php?id=100067908091448",
    icon: "facebook",
  },
  {
    label: "Email",
    handle: "indrajitkumar23541@gmail.com",
    href: "mailto:indrajitkumar23541@gmail.com",
    icon: "mail",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "01. About Me",
  title: "Architecting Tomorrow's Technology.",
  bio: "I'm Indrajit Kumar, a B.Tech Computer Science student at Jagannath University, Jaipur (Expected 2027), experienced in independently designing, building, and deploying full-stack applications and AI-powered systems.",
  secondaryBio:
    "My engineering workflow covers system design, database modeling, backend APIs, responsive frontends, and LLM integrations with Next.js, TypeScript, Node.js, FastAPI, SQL, Redis, and Docker.",
  recruiterSnapshot: [
    {
      label: "Target Roles",
      value: "SDE Intern • Full-Stack / Backend • AI Engineer",
    },
    {
      label: "Education",
      value: "B.Tech CSE — Jagannath University, Jaipur (2023–2027)",
    },
    {
      label: "Core Stack",
      value: "Next.js • TypeScript • Node.js • FastAPI • SQL & Redis",
    },
    {
      label: "Availability",
      value: "Jaipur, India • Remote & On-site Ready",
    },
  ],
  pillars: [
    {
      index: "01",
      icon: "code" as const,
      title: "End-to-End Product Ownership",
      detail:
        "Independent execution from architecture and schema design to responsive UI and Docker/Vercel deployment across Prago Medical App and Indra-MarketMind.",
    },
    {
      index: "02",
      icon: "ai" as const,
      title: "Applied AI & Backend Systems",
      detail:
        "Practical experience integrating Groq Llama 3, Google Gemini, OpenAI, RAG pipelines, and PyTorch into low-latency REST and WebSocket services.",
    },
    {
      index: "03",
      icon: "award" as const,
      title: "Verified CS & Open-Source Core",
      detail:
        "Strong foundation in C++ (DSA), OS, DBMS, CN, and OOP, backed by ISRO AI/ML, Cisco OpenEDG PCAP Python, and SWOC 2026 appreciation.",
    },
  ],
  highlights: [
    {
      icon: "education" as const,
      title: "B.Tech CSE",
      line1: "Jagannath University, Jaipur",
      line2: "(Jul 2023 – Expected Jul 2027)",
    },
    {
      icon: "code" as const,
      title: "Full-Stack Development",
      line1: "Backend • APIs • AI Systems",
      line2: "End-to-End Ownership",
    },
    {
      icon: "award" as const,
      title: "Verified Credentials",
      line1: "Cisco Python • ISRO AI/ML",
      line2: "SWOC 2026 Appreciation",
    },
  ],
  quoteTitle: "Engineered for Scale & Intelligence.",
  quoteBody:
    "Turning complex problems into reliable full-stack systems, clean APIs, and production-ready AI products.",
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    index: "01",
    title: "Frontend Engineering",
    focusLine: "Accessible, type-safe web interfaces and modern design systems.",
    summaryLines: [
      "React.js • Next.js • TypeScript",
      "Tailwind CSS • Vite • HTML5 • CSS3",
    ],
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "Vite",
      "HTML5",
      "CSS3",
    ],
    icon: "frontend",
  },
  {
    id: "backend",
    index: "02",
    title: "Backend Development",
    focusLine: "Scalable APIs, real-time services, and modular backend architecture.",
    summaryLines: [
      "Node.js • Express.js • FastAPI",
      "REST APIs • GraphQL • Microservices",
    ],
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "JWT Authentication",
      "Microservices",
    ],
    icon: "backend",
  },
  {
    id: "databases",
    index: "03",
    title: "Databases & Infra",
    focusLine: "Relational & NoSQL stores, caching, containers, and cloud deployment.",
    summaryLines: [
      "SQL • MySQL • PostgreSQL • MongoDB",
      "Redis • Docker • AWS • GCP • CI/CD",
    ],
    items: [
      "SQL",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "MongoDB",
      "Redis",
      "Supabase",
      "Firebase",
      "Docker",
      "AWS & GCP",
      "Linux",
      "Git & CI/CD",
    ],
    icon: "database",
  },
  {
    id: "ai",
    index: "04",
    title: "AI & LLM Integration",
    focusLine: "Applied LLM workflows, retrieval pipelines, and deep learning tooling.",
    summaryLines: [
      "OpenAI • Gemini • Groq • RAG",
      "Llama 3 • LangChain • Hugging Face",
    ],
    items: [
      "Generative AI",
      "OpenAI API",
      "Google Gemini",
      "Groq (Llama 3)",
      "Ollama & Qwen",
      "RAG",
      "LangChain",
      "Hugging Face",
      "PyTorch",
      "TensorFlow",
    ],
    icon: "ai",
  },
  {
    id: "core",
    index: "05",
    title: "Problem Solving",
    focusLine: "Algorithmic problem solving and core computer science foundations.",
    summaryLines: [
      "C++ (DSA) • Python • Algorithms",
      "OOP • DBMS • OS • Networks",
    ],
    items: [
      "C++ (DSA)",
      "Python",
      "Data Structures & Algorithms",
      "OOP",
      "Operating Systems",
      "DBMS",
      "Computer Networks",
    ],
    icon: "problem",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "indra-marketmind",
    slug: "Indra-MarketMind",
    index: "01",
    name: "Indra-MarketMind",
    category: "AI-Powered Financial Market Intelligence Platform",
    shortCategory: "Financial Intelligence Platform",
    tagline:
      "Multi-model financial sentiment engine and hybrid time-series forecasting dashboard.",
    overview:
      "AI-powered financial intelligence platform uniting real-time market data, financial news, and alternative data sources into actionable insights through a unified analytics dashboard.",
    highlights: [
      "Engineered a unified analytics dashboard turning fragmented financial news and market feeds into actionable signals.",
      "Built a multi-model financial sentiment analysis engine combining FinBERT, RoBERTa, FinGPT, VADER, and TextBlob.",
      "Implemented hybrid time-series forecasting with Meta Prophet and PyTorch LSTM backed by FastAPI, PostgreSQL, and Redis.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PyTorch",
      "Hugging Face Transformers",
      "Prophet",
      "PostgreSQL",
      "Redis",
      "Docker",
    ],
    shortTech: ["Python", "FastAPI", "Next.js"],
    liveUrl: "https://indra-marketmind.vercel.app/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/indrajitkumar23541-a11y/Indra-MarketMind",
    imagePath: "/images/projects/marketmind.jpg",
    artworkVariant: "marketmind",
  },
  {
    id: "prago-ai",
    slug: "Prago-Medical-App",
    index: "02",
    name: "Prago Medical App",
    category: "AI Powered Medical Super App",
    shortCategory: "Healthcare Ecosystem",
    tagline:
      "Multi-portal healthcare platform uniting patient care, diagnostics, and AI assistance.",
    overview:
      "Multi-portal healthcare platform with dedicated Patient, Partner, and Admin interfaces supporting doctor appointments, diagnostic lab bookings, e-pharmacy workflows, and AI assistance.",
    highlights: [
      "Developed Patient, Partner, and Admin interfaces for doctor appointments, diagnostic lab bookings, and e-pharmacy flows.",
      "Architected an NPM Workspaces monorepo with an Express API Gateway and separate Identity, Clinical, Partner, and Core services.",
      "Integrated Groq Llama 3 and Google Gemini Vision alongside JWT RBAC, Redis caching, MySQL 8.0, Razorpay, and Docker.",
    ],
    technologies: [
      "React.js",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL 8.0",
      "Redis",
      "Groq (Llama 3)",
      "Gemini Vision",
      "Razorpay",
      "Docker",
    ],
    shortTech: ["React", "Node.js", "MySQL"],
    liveUrl: "https://prago-medical.vercel.app/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/indrajitkumar23541-a11y/PraGo-Medical-App",
    imagePath: "/images/projects/prago-medical.jpg",
    artworkVariant: "prago",
  },
  {
    id: "velocity-x",
    slug: "VELOCITY-X",
    index: "03",
    name: "VELOCITY X",
    category: "3D Cyber Highway Racing & Pursuit Game",
    shortCategory: "3D Racing & Pursuit",
    tagline:
      "Real-time WebGL 2.0 3D highway racing and autonomous police pursuit experience.",
    overview:
      "Immersive browser-based 3D racing and police pursuit game featuring real-time highway physics, dynamic camera controls, autonomous traffic AI, and offline-first PWA support.",
    highlights: [
      "Engineered real-time highway rendering, vehicle physics, dynamic cameras, and nitro mechanics using Three.js and WebGL 2.0.",
      "Built autonomous traffic and police pursuit systems with lane-changing, collision detection, and dynamic interceptor maneuvers.",
      "Optimized rendering with object pooling, instanced rendering, throttled React HUD updates, Web Audio synthesis, and Capacitor/Electron packaging.",
    ],
    technologies: [
      "React.js",
      "TypeScript",
      "Three.js",
      "WebGL 2.0",
      "Vite",
      "Web Audio API",
      "Capacitor",
      "Electron",
    ],
    shortTech: ["Three.js", "WebGL 2.0", "React"],
    liveUrl: "https://indrajitkumar23541-a11y.github.io/VELOCITY-X/",
    liveLabel: "Live Demo",
    githubUrl: "https://github.com/indrajitkumar23541-a11y/VELOCITY-X",
    imagePath: "/images/projects/velocity-x.jpg",
    artworkVariant: "velocity",
  },
  {
    id: "promptly-ai",
    slug: "Promptly-AI",
    index: "04",
    name: "Promptly-AI",
    category: "AI-Powered Image Generation & Editing Studio",
    shortCategory: "AI Image Studio",
    tagline:
      "Stable Diffusion and PyTorch studio for text-to-image synthesis, inpainting, and restoration.",
    overview:
      "AI-powered image generation and editing studio leveraging Stable Diffusion and PyTorch to transform text prompts into high-quality visuals with fine-grained creative controls.",
    highlights: [
      "Built text-to-image and image-to-image generation pipelines using Stable Diffusion, PyTorch, and Hugging Face Transformers.",
      "Integrated Inpainting, Outpainting, Prompt Weighting, Textual Inversion, and configurable generation parameters.",
      "Implemented an interactive Gradio UI backed by FastAPI with image upscaling and face restoration via GFPGAN and CodeFormer.",
    ],
    technologies: [
      "Python",
      "PyTorch",
      "Stable Diffusion",
      "Gradio",
      "FastAPI",
      "Hugging Face",
      "OpenCLIP",
      "GFPGAN",
      "CodeFormer",
    ],
    shortTech: ["Python", "PyTorch", "FastAPI"],
    githubUrl: "https://github.com/indrajitkumar23541-a11y?tab=repositories",
    imagePath: "/images/projects/promptly-ai.jpg",
    artworkVariant: "promptly",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | null {
  const normalized = decodeURIComponent(slug).trim().toLowerCase();
  if (!normalized) return null;

  return (
    PROJECTS.find(
      (p) =>
        p.slug.toLowerCase() === normalized ||
        p.id.toLowerCase() === normalized ||
        p.name.toLowerCase().replace(/\s+/g, "-") === normalized ||
        p.name.toLowerCase() === normalized
    ) ?? null
  );
}

export const EDUCATION_DATA = {
  institution: "Jagannath University",
  location: "Jaipur, India",
  degree: "B. Tech in Computer Science",
  period: "Jul 2023 – Expected Jul 2027",
  coursework: [
    "Data Structures & Algorithms",
    "Operating Systems",
    "DBMS",
    "Computer Networks",
    "OOP",
    "AI",
    "ML",
  ],
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "PCAP: Programming Essentials in Python",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute",
    date: "July 2024",
  },
  {
    title: "AI/ML for Geodata Analysis",
    issuer: "Indian Space Research Organisation (ISRO)",
    date: "June 2025",
  },
  {
    title: "SWOC 2026 – Certificate of Appreciation",
    issuer: "Social Winter of Code",
    date: "2026",
  },
];

export const ACADEMIC_TIMELINE = [
  {
    title: "B.Tech CSE",
    subtitle: "Jagannath University, Jaipur",
    date: "2023 – 2027",
  },
  {
    title: "AI/ML for Geodata Analysis",
    subtitle: "ISRO Certification",
    date: "June 2025",
  },
  {
    title: "PCAP Python & SWOC",
    subtitle: "Cisco · OpenEDG · SWOC 2026",
    date: "2024 – 2026",
  },
];

export const QUICK_QUERIES: QuickQueryItem[] = [
  {
    id: "resume",
    label: "View Resume PDF",
    query: "Can I view or download Indrajit's resume?",
    icon: "file",
  },
  {
    id: "specialty",
    label: "Core Specialty",
    query: "What is Indrajit's core technical specialty?",
    icon: "lightbulb",
  },
  {
    id: "ai",
    label: "AI & LLM Skills",
    query: "Tell me about his AI and LLM integration experience.",
    icon: "bot",
  },
  {
    id: "availability",
    label: "Hiring Availability",
    query: "Is Indrajit available for internships and full-time roles?",
    icon: "calendar",
  },
  {
    id: "advantages",
    label: "Key Advantages",
    query: "What makes Indrajit stand out as a fresher?",
    icon: "star",
  },
  {
    id: "projects",
    label: "Top Projects",
    query: "Tell me about Indrajit's top featured projects.",
    icon: "rocket",
  },
  {
    id: "contact",
    label: "Contact Info",
    query: "How can I contact or connect with Indrajit directly?",
    icon: "mail",
  },
];

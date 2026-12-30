export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  icon: "github" | "linkedin" | "code" | "twitter" | "instagram" | "facebook" | "mail";
}

export interface ProjectServiceNode {
  name: string;
  runtime: string;
  responsibility: string;
}

export interface ArchitectureTierNode {
  title: string;
  subtitle: string;
  badge?: string;
}

export interface ArchitectureTier {
  layerName: string;
  protocol?: string;
  tone: "client" | "gateway" | "engine" | "data";
  nodes: ArchitectureTierNode[];
}

export interface DatabaseEntity {
  tableName: string;
  engine: string;
  keyFields: string;
  purpose: string;
}

export interface ApiFlowEndpoint {
  method: "GET" | "POST" | "PUT" | "WS" | "IPC" | "LOCAL";
  route: string;
  target: string;
  purpose: string;
  guard: string;
}

export interface ProjectScreenshot {
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export interface ProjectCaseStudy {
  role: string;
  architectureTag: string;
  deploymentTarget: string;
  problemHeading?: string;
  solutionHeading?: string;
  lifecycleSummary: string;
  problem: string;
  ideationGoals: string[];
  architectureFlow: string;
  architecturePoints: string[];
  architectureTiers: ArchitectureTier[];
  systemModules: ProjectServiceNode[];
  databaseSchema: {
    primaryEngine: string;
    cacheOrSecondary: string;
    summary: string;
    entities: DatabaseEntity[];
  };
  apiFlow: {
    requestTrace: string[];
    endpoints: ApiFlowEndpoint[];
  };
  screenshots: ProjectScreenshot[];
  coreEngineering: {
    title: string;
    summary: string;
    points: string[];
  }[];
  engineeringDecisions: { title: string; rationale: string }[];
  challenges: { challenge: string; solution: string }[];
  deploymentPipeline: {
    strategy: string;
    environments: string[];
    steps: string[];
    notes: string;
  };
  outcomesAndLearnings: string[];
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
  caseStudy: ProjectCaseStudy;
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
    caseStudy: {
      role: "Full-Stack & Quantitative AI Architect",
      architectureTag: "Next.js 16 + 10 FastAPI Microservices",
      deploymentTarget: "Vercel Edge · Docker Compose · Kubernetes",
      lifecycleSummary:
        "Built a decoupled Next.js 16 + FastAPI microservices terminal backed by PostgreSQL 16 (pgvector) and Redis 7. It unifies live quotes across 19 global exchanges, a 5-model financial NLP ensemble, hybrid forecasting, and empirical quant risk tools inside one real-time dashboard.",
      problem:
        "Retail traders and student quants typically juggle disconnected RSS news feeds, static screeners, and basic charts across separate tabs—making it slow and error-prone to tell whether breaking news actually drives stock volatility. Institutional terminals solve this, but remain expensive and closed off from everyday developers and Indian (NSE/BSE) + global market workflows.",
      ideationGoals: [
        "10-Service Async Microservices Mesh: Separated live quote ingestion, NLP scoring, technical analytics, hybrid forecasting, RAG copilot, and alerts across FastAPI ports 8001–8010 so heavy ML jobs never block the UI.",
        "5-Model Sentiment & Hybrid Forecasting: Combined FinBERT, RoBERTa-Financial, FinGPT, VADER, and TextBlob consensus (-1.0 to +1.0) with Meta Prophet seasonality + PyTorch Bi-LSTM volatility forecasting.",
        "Empirical Quant Research & Risk Suite: Built a 7-Factor Fear & Greed terminal, 252-day vectorized strategy backtester, Statsmodels Granger causality F-tests (1D–7D), and 1,000-path GBM Monte Carlo VaR.",
        "CyberShield Security & Multi-Environment Deploy: Hardened Next.js edge middleware (CSP/HSTS, sliding-window rate limits, regex ticker validation) and shipped across Vercel Edge, Docker Compose, and Kubernetes HPA.",
      ],
      architectureFlow:
        "Next.js 16 Web Terminal (:3000) → FastAPI API Gateway (:8000) → 10 Async Python Microservices (:8001–:8010) → PostgreSQL 16 (pgvector) + Redis 7 Cache",
      architecturePoints: [
        "Decoupled Next.js 16 + TypeScript web terminal from 10 domain-specific FastAPI microservices orchestrated asynchronously with Docker Compose and Kubernetes.",
        "PostgreSQL 16 with pgvector powers persistent financial records and semantic RAG retrieval, while Redis 7 caches high-frequency market quotes and analytics payloads.",
        "Clerk 3-way authentication (Google One Tap, SMS OTP, Email OTP) paired with Next.js edge middleware rate limiting and real-time admin Email/Telegram user alerts.",
      ],
      architectureTiers: [
        {
          layerName: "01 · Client Presentation & Auth Edge",
          protocol: "HTTPS · Clerk __session · Next.js Middleware (100 req/min / 25 req/min AI)",
          tone: "client",
          nodes: [
            {
              title: "Next.js 16 Terminal UI",
              subtitle: "Live Feed, Fear & Greed, Screener, Insider Radar & RRG",
              badge: "Port :3000 / Vercel Edge",
            },
            {
              title: "AI Quant & Alpha Research Lab",
              subtitle: "252-Day Backtest, Granger F-Test & 1,000-Path Monte Carlo",
              badge: "/research + Streamlit :8501",
            },
            {
              title: "CyberShield Edge Guard",
              subtitle: "CSP/HSTS, Regex Ticker Validation & 100KB POST Cap",
              badge: "middleware.ts",
            },
          ],
        },
        {
          layerName: "02 · Unified Ingestion & API Gateway",
          protocol: "Explicit Trusted CORS · Async HTTP Service Mesh",
          tone: "gateway",
          nodes: [
            {
              title: "FastAPI API Gateway",
              subtitle: "Unified Reverse Proxy, Service Health Probe (/api/system/status) & Route Mesh",
              badge: "Port :8000",
            },
          ],
        },
        {
          layerName: "03 · 10 Async Python Microservices",
          protocol: "REST + Async Queue + SQLAlchemy ORM",
          tone: "engine",
          nodes: [
            {
              title: "Data Ingestion & Alt Data",
              subtitle: "Yahoo OHLCV (19 Hubs), SEC Form 4, NSE Deals & Trends",
              badge: "Ports :8001 / :8010",
            },
            {
              title: "5-Model NLP Ensemble",
              subtitle: "FinBERT, RoBERTa, FinGPT, VADER & TextBlob Scoring",
              badge: "Port :8002",
            },
            {
              title: "Analytics & Hybrid Forecaster",
              subtitle: "RSI-14, Granger Causality, Prophet + PyTorch Bi-LSTM",
              badge: "Ports :8003 / :8004",
            },
            {
              title: "Alerts, RAG, Trade & Audio",
              subtitle: "Telegram/Email Alerts, LangChain RAG, Paper Broker & Whisper",
              badge: "Ports :8005–:8009",
            },
          ],
        },
        {
          layerName: "04 · Persistence, Vector Store & Live Wire Feeds",
          protocol: "Indexed Postgres Relations · Vector Search · Sub-ms Redis TTL",
          tone: "data",
          nodes: [
            {
              title: "PostgreSQL 16 + pgvector",
              subtitle: "stocks, articles (SHA256), sentiment_scores, watchlists, signal_events",
              badge: "Primary DB + Vector",
            },
            {
              title: "Redis 7 Cache",
              subtitle: "Live market spot quotes, screener frames & volatility deltas",
              badge: "In-Memory Cache",
            },
            {
              title: "Admin Ledger & Alerts",
              subtitle: "IST registration telemetry -> Email & Telegram bot webhook",
              badge: "/api/admin/users",
            },
          ],
        },
      ],
      databaseSchema: {
        primaryEngine: "PostgreSQL 16 + pgvector (SQLAlchemy ORM + Alembic)",
        cacheOrSecondary: "Redis 7 + JSONB Event Sourcing",
        summary:
          "Normalized relational entities store instrument metadata, SHA256-deduplicated news articles, per-model transformer polarity scores, and an immutable UUID/JSONB signal audit trail.",
        entities: [
          {
            tableName: "stocks",
            engine: "PostgreSQL",
            keyFields: "id, ticker (PK/Idx), exchange, exchange_code, sector, country, currency",
            purpose: "Master security registry across NSE/BSE, NASDAQ, and 19 global hubs with currency/sharding keys.",
          },
          {
            tableName: "articles",
            engine: "PostgreSQL",
            keyFields: "id, external_id (Unique), ticker (FK), source, content_hash (SHA256), published_at",
            purpose: "Stores ingested financial dispatches with SHA256 content deduplication across RSS, Reddit, and market wires.",
          },
          {
            tableName: "sentiment_scores",
            engine: "PostgreSQL",
            keyFields: "article_id (FK), finbert_score, roberta_score, fingpt_score, ensemble_score, confidence, processing_ms",
            purpose: "Persists individual 5-model weights alongside ensemble consensus score (-1.0 to +1.0) and agreement flag.",
          },
          {
            tableName: "watchlists & signal_events",
            engine: "PostgreSQL + JSONB",
            keyFields: "watchlists(user_id, alert_bullish, alert_bearish) · signal_events(event_id UUID, event_payload JSONB)",
            purpose: "Tracks trader watchlists/thresholds plus an immutable event-sourced ledger for triggered AI signals.",
          },
        ],
      },
      apiFlow: {
        requestTrace: [
          "1. Next.js Edge Middleware enforces IP sliding-window rate limit (100 req/m or 25 req/m AI), inspects for traversal/SQL signatures, and validates ticker regex ^[A-Za-z0-9.\\-_\\^=]{1,20}$.",
          "2. Request forwards to FastAPI Gateway (:8000) under strict trusted CORS origin validation.",
          "3. Gateway routes market telemetry to Ingestion (:8001) or Sentiment/Quant engines (:8002–:8004) with Redis 7 cache check first.",
          "4. Cache miss queries PostgreSQL 16 (pgvector) / live OHLCV feeds, runs FinBERT/Prophet/Statsmodels math, persists SignalEvent, and returns JSON + live volatile alert triggers.",
        ],
        endpoints: [
          {
            method: "GET",
            route: "/api/system/status",
            target: "Gateway (:8000)",
            purpose: "Health probe across all 10 downstream FastAPI microservices and Redis/PG nodes.",
            guard: "Trusted CORS · Rate Limited",
          },
          {
            method: "GET",
            route: "/fetch/market/{ticker}/chart?range=1y",
            target: "Ingestion (:8001)",
            purpose: "Streams 252 real daily OHLCV bars and spot quotes with INR/USD auto-detection.",
            guard: "Ticker Regex · Redis TTL",
          },
          {
            method: "POST",
            route: "/analyze/ensemble",
            target: "Sentiment (:8002)",
            purpose: "Scores headline/article across FinBERT, RoBERTa, FinGPT, VADER, and TextBlob.",
            guard: "25 req/min · 100KB POST Cap",
          },
          {
            method: "GET",
            route: "/analytics/granger",
            target: "Analytics (:8003)",
            purpose: "Computes 1D–7D Statsmodels F-test p-values & rolling 30D Pearson correlation.",
            guard: "Validated Horizon Bounds",
          },
          {
            method: "GET",
            route: "/forecast/hybrid",
            target: "Forecaster (:8004)",
            purpose: "Runs Meta Prophet seasonality + PyTorch Bi-LSTM residuals + 1,000-path GBM cone.",
            guard: "25 req/min AI Limit",
          },
          {
            method: "GET",
            route: "/api/screener · /api/insider · /api/chat",
            target: "Edge Routes (:3000)",
            purpose: "Multi-factor RSI-14 scanner, SEC Form 4 / NSE block deals, and Copilot diagnostics.",
            guard: "Edge Rate Limiter + Clerk",
          },
        ],
      },
      screenshots: [
        {
          src: "/images/case-studies/marketmind-live.png",
          title: "Live Institutional Terminal Dashboard",
          caption:
            "Captured from indra-marketmind.vercel.app showing Global Fear & Greed (7 technical factors), live NIFTY 50 spot telemetry, 24h article ingestion counter, and 5/5 active NLP model status.",
          tag: "Live Production UI",
        },
        {
          src: "/images/case-studies/marketmind-quant.png",
          title: "Native AI Quant & Alpha Research Lab",
          caption:
            "Real-time vectorized backtest over 252 NVIDIA sessions comparing 5-NLP Sentiment Momentum vs Mean Reversion & Golden Cross with live Stop Loss / Take Profit sliders.",
          tag: "Quant Research (/research)",
        },
        {
          src: "/images/case-studies/marketmind-banner.png",
          title: "Indra-MarketMind System Architecture Header",
          caption:
            "Official repository visual identity highlighting the 19-global-exchange hub footprint and 5-model sentiment stack.",
          tag: "Repository Branding",
        },
      ],
      systemModules: [
        {
          name: "Web Terminal & AI Quant Lab",
          runtime: "Next.js 16 · Port 3000",
          responsibility:
            "Dark Sci-Fi terminal UI, Live Feed, 7-Factor Fear & Greed, Stock Deep Dive, RRG Sector Flow, Watchlist & Research Lab.",
        },
        {
          name: "API Gateway Mesh",
          runtime: "FastAPI · Port 8000",
          responsibility:
            "Unified reverse proxy, request routing, health monitoring (/api/system/status), and strict CORS origin enforcement.",
        },
        {
          name: "Data Ingestion & Alt Data",
          runtime: "FastAPI · Ports 8001 & 8010",
          responsibility:
            "252-day daily OHLCV Yahoo Finance market bars, 19 global exchange hubs, SEC EDGAR Form 4, NSE bulk deals, and search trends.",
        },
        {
          name: "5-Model NLP Sentiment Engine",
          runtime: "FastAPI · Port 8002",
          responsibility:
            "Weighted consensus across FinBERT, RoBERTa-Financial, FinGPT, VADER, and TextBlob with bullish/bearish asset corridors.",
        },
        {
          name: "Analytics & Hybrid Forecaster",
          runtime: "FastAPI · Ports 8003 & 8004",
          responsibility:
            "RSI-14, 50-EMA/200-SMA screener, Statsmodels Granger causality (1D–7D), Meta Prophet + PyTorch Bi-LSTM forecasts, and 1,000-path GBM Monte Carlo.",
        },
        {
          name: "Alerts, RAG, Auto-Trade & Audio",
          runtime: "FastAPI · Ports 8005–8009",
          responsibility:
            "Price/RSI alerts, LangChain + pgvector RAG copilot, Kelly-criterion paper trading, Whisper earnings diarization, and whale tracking.",
        },
      ],
      coreEngineering: [
        {
          title: "Dual Transformer NLP & Reasoning Pipeline",
          summary:
            "Processed incoming financial dispatches through FinBERT and RoBERTa-Financial alongside FinGPT, VADER, and TextBlob to emit -1.0 to +1.0 scores, Bullish/Bearish asset corridors, and dynamic trending catalyst tags.",
          points: [
            "Tracked NLP diagnostics telemetry across active 24h article feeds (97.4% semantic accuracy, 18.5 ms inference latency noted in project benchmarks).",
            "Automatic extraction of clickable market catalyst hashtags such as #NIFTY50, #CrudeOil, and #FederalReserve.",
          ],
        },
        {
          title: "Institutional Quant Lab, Fear & Greed & Solvency",
          summary:
            "Built dedicated quantitative terminals anchored to live historical candles rather than static mock data.",
          points: [
            "7-Factor Institutional Fear & Greed decomposition across 125-DMA momentum, VIX volatility, 52W breadth, safe-haven flows, HYG/LQD spread, PCR, and macro liquidity.",
            "252-day vectorized strategy backtester (Sharpe/Sortino/Calmar, underwater drawdown depth), DCF sensitivity sliders, Piotroski F-Score, Altman Z-Score, and 1,000-path Monte Carlo VaR.",
          ],
        },
        {
          title: "CyberShield Defense-in-Depth & Live Push",
          summary:
            "Hardened every layer against scraping, XSS, clickjacking, DoS payloads, and injection vectors.",
          points: [
            "Strict CSP, HSTS (2-year preload), X-Frame-Options: DENY, Permissions-Policy, and stripped X-Powered-By header in next.config.ts.",
            "Sliding-window edge rate limiting (100 req/min API, 25 req/min AI/forecast), 100KB POST payload cap, regex ticker validation, and Chrome/OS HTML5 push notifications for >0.8% macro volatility.",
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: "Hybrid Prophet + PyTorch Bi-LSTM Forecasting",
          rationale:
            "Combined Meta Prophet for seasonality decomposition with PyTorch Bi-LSTM for non-linear volatility sequences instead of relying on a single brittle regression curve.",
        },
        {
          title: "PostgreSQL 16 + pgvector & Redis 7 Tiering",
          rationale:
            "Used pgvector for semantic news/ticker similarity search alongside Redis caching so repeated screener and terminal lookups avoid redundant external market API calls.",
        },
        {
          title: "Microservices Mesh Over Single Blocking Server",
          rationale:
            "Isolating heavy NLP inference, PyTorch/Prophet training, and live market polling across ports 8001–8010 ensures slow model runs never freeze the Next.js UI or gateway.",
        },
      ],
      challenges: [
        {
          challenge: "Cross-Timezone Multi-Market Sync:",
          solution:
            "Global feeds across 19 exchanges trade in different sessions and currencies (INR vs USD). Built timezone-aware session clocks (Mumbai, NY, London, Tokyo, Sydney) with automatic currency detection and accurate session closes.",
        },
        {
          challenge: "Noisy Headlines vs. Real Price Signals:",
          solution:
            "Raw sentiment spikes often create false trading signals. Added a multi-lag Granger Causality test (1D–7D F-test + 30-day rolling Pearson correlation) inside the Quant Lab so every signal can be validated empirically.",
        },
        {
          challenge: "High-Frequency API Latency & Rate Limits:",
          solution:
            "Repeated screener and chart lookups risked exhausting external market feeds. Layered Redis 7 TTL caching with SHA256-deduplicated PostgreSQL article storage to serve repeated queries fast and cleanly.",
        },
        {
          challenge: "Edge Security Against Scraping & DoS:",
          solution:
            "Public AI and quote endpoints are prime targets for abuse. Enforced sliding-window rate limits (100 req/m API, 25 req/m AI), 100KB POST payload caps, regex ticker sanitization, and strict CSP/HSTS headers in Next.js middleware.",
        },
      ],
      deploymentPipeline: {
        strategy:
          "1-Click Local Orchestration, Containerized Docker Compose, Kubernetes HPA Cluster & Vercel Edge UI",
        environments: [
          "Vercel Production Edge (indra-marketmind.vercel.app)",
          "Docker Compose Full Stack",
          "Kubernetes Cluster (k8s/ manifests)",
          "One-Click Windows/Python Launcher (run.bat / launcher.py)",
        ],
        steps: [
          "Configured offline fallbacks and optional .env keys so contributors can boot the full stack via run.bat / launcher.py in minutes.",
          "Packaged PostgreSQL 16 (pgvector), Redis 7, all FastAPI services, and the frontend inside docker compose up --build.",
          "Authored Kubernetes manifests (namespace, configmap, secrets, ingress, services-deployment, and HorizontalPodAutoscaler hpa.yaml) for scalable cluster deployment.",
          "Deployed the production Next.js 16 terminal to Vercel Edge with automated security headers and multilingual English/Hindi/Hinglish UI.",
        ],
        notes:
          "Every live demo URL on Vercel mirrors the Edge screener, insider radar, RRG, watchlist, and AI terminal with automatic currency formatting.",
      },
      outcomesAndLearnings: [
        "Learned how to decompose heavy ML/NLP pipelines cleanly behind an API gateway so frontend UX stays responsive.",
        "Practiced translating quantitative finance concepts (Granger causality, Monte Carlo GBM cones, Piotroski F-Score, Relative Rotation Graphs) into clean interactive visualizations.",
        "Applied production defense-in-depth hardening at the Next.js edge middleware and HTTP security header layers.",
      ],
    },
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
    caseStudy: {
      role: "Lead Full-Stack & Microservices Architect",
      architectureTag: "NPM Workspaces Monorepo · Strangler Fig",
      deploymentTarget: "MySQL 8.0 · Redis 7 · Docker · Vercel",
      lifecycleSummary:
        "Architected an NPM Workspaces healthcare monorepo uniting Patient, Partner, and Super Admin React 19 portals behind a central Express API Gateway and Strangler Fig microservices—powered by MySQL 8.0, Redis 7, Supabase Auth, Groq Llama 3, and Google Gemini Vision.",
      problem:
        "Everyday healthcare journeys are fragmented across separate tools—patients bounce between disconnected doctor booking sites, lab PDFs, and pharmacies, while clinics and diagnostic labs deal with slow manual KYC verification and broken order handoffs. A single unified platform had to support multiple sensitive user roles without tangling business logic inside one bloated server.",
      ideationGoals: [
        "3-Portal Monorepo + Strangler Fig Gateway: Unified Customer (:5173), Admin (:5175), and Business (:5176) React 19 apps sharing @prago/ui behind an Express API Gateway (:4000) routing to Identity, Clinical, Partner, and Core services.",
        "4 Vertical Partner Dashboards: Built tailored experiences for Doctors, Pharmacies, Hospitals, and Diagnostic Labs with draft-resumable PRG-* KYC onboarding (DRAFT → UNDER_REVIEW → APPROVED).",
        "Multimodal Clinical AI & Patient Vault: Integrated Dr. PraGo AI (Groq Llama 3 + Gemini Vision Rx/report scanning), MediaPipe camera vitals/NutriScan, encrypted PHI Vault, and 1-click GPS Emergency SOS.",
        "OWASP Security & ACID Payments: Implemented server-calculated Razorpay checkout inside MySQL 8.0 transactions alongside HS256 JWT + Supabase RBAC, rate limiting, and parameterized queries.",
      ],
      architectureFlow:
        "React 19 Portals (Customer :5173 · Admin :5175 · Business :5176) → Express API Gateway (:4000) → Identity (:4001) · Clinical (:4002) · Partner (:4003) · Core (:5006) → MySQL 8.0 & Redis 7",
      architecturePoints: [
        "NPM Workspaces monorepo unifying three React 19 + Vite 8 + Tailwind v4 apps alongside @prago/ui behind a central http-proxy-middleware Express API Gateway.",
        "Strangler Fig migration extracting @prago/identity (auth/OTP/JWT RBAC), @prago/clinical (doctor cockpit/Digital Rx/appointments), and @prago/partner-service (labs/pharmacy/hospitals/KYC) while preserving AI, payments, and SOS on port 5006.",
        "Backed by MySQL 8.0 (prago_db via prepared mysql2/promise queries), Redis 7 caching/rate-limiting, and Supabase Auth OAuth session bridging.",
      ],
      architectureTiers: [
        {
          layerName: "01 · Multi-Tenant Client Portals (React 19 + Vite 8 + Tailwind v4)",
          protocol: "HTTPS · Bearer HS256 JWT + Supabase OAuth · Socket.IO",
          tone: "client",
          nodes: [
            {
              title: "Patient Super App",
              subtitle: "Dr. PraGo AI, MediaPipe Vitals, Lab Bookings, Pharmacy & SOS",
              badge: "apps/customer :5173",
            },
            {
              title: "4-Vertical Partner Portal",
              subtitle: "Doctor, Pharmacy, Hospital & Diagnostic Lab Dashboards",
              badge: "apps/business :5176",
            },
            {
              title: "Super Admin Console",
              subtitle: "PRG-* KYC Approvals, Leaflet Telemetry & Recharts Analytics",
              badge: "apps/admin :5175",
            },
          ],
        },
        {
          layerName: "02 · Central HTTP Reverse Proxy Gateway",
          protocol: "http-proxy-middleware · Helmet · express-rate-limit · CORS",
          tone: "gateway",
          nodes: [
            {
              title: "@prago/api-gateway",
              subtitle: "Centralized prefix routing, liveness check (/gateway-health) & partner upload proxies",
              badge: "Port :4000",
            },
          ],
        },
        {
          layerName: "03 · Strangler Fig Domain Microservices & Core Engine",
          protocol: "Express Services (:4001–:4003) + Fallback Monolith (:5006)",
          tone: "engine",
          nodes: [
            {
              title: "@prago/identity",
              subtitle: "Registration, Login, OTP, HS256 JWT issuance & RBAC guards",
              badge: "Port :4001",
            },
            {
              title: "@prago/clinical",
              subtitle: "Doctor OPD cockpit, DigitalRxModal signing & patient chat",
              badge: "Port :4002",
            },
            {
              title: "@prago/partner-service",
              subtitle: "Labs CRUD, Pharmacy store ops, Hospital beds & KYC state machine",
              badge: "Port :4003",
            },
            {
              title: "Core Engine",
              subtitle: "Groq Llama 3, Gemini Vision, Razorpay checkout & GPS Emergency SOS",
              badge: "Port :5006",
            },
          ],
        },
        {
          layerName: "04 · Relational ACID Data, Cache & External Cloud Providers",
          protocol: "Parameterized mysql2/promise · Redis TTL · External AI & Payment Webhooks",
          tone: "data",
          nodes: [
            {
              title: "MySQL 8.0 (prago_db)",
              subtitle: "Users, Patients, Doctors, Partners, Labs, Prescriptions & Orders",
              badge: "Port :3306",
            },
            {
              title: "Redis 7 & Supabase Auth",
              subtitle: "OTP rate limiting, caching & OAuth session verification",
              badge: "Cache + Auth",
            },
            {
              title: "Groq · Gemini · Razorpay",
              subtitle: "LLM inference, vision Rx parsing & server-verified payments",
              badge: "External APIs",
            },
          ],
        },
      ],
      databaseSchema: {
        primaryEngine: "MySQL 8.0 (prago_db via prepared mysql2/promise)",
        cacheOrSecondary: "Redis 7 + Supabase Auth Session Store",
        summary:
          "Multi-schema SQL architecture enforcing ACID order settlements, entity ownership separation (patient/doctor/pharmacy/lab/hospital), and draft-resumable PRG-* KYC onboarding.",
        entities: [
          {
            tableName: "users & patients",
            engine: "MySQL 8.0",
            keyFields: "id, email, role, phone, supabase_uid, patient_id (FK)",
            purpose: "Core multi-tenant identity ledger bridging RBAC permissions and Patient health profiles.",
          },
          {
            tableName: "doctors, hospitals & partner_applications",
            engine: "MySQL 8.0",
            keyFields: "application_code (PRG-*), partner_type, kyc_status (DRAFT/UNDER_REVIEW/APPROVED)",
            purpose: "Persists category-specific partner credentials, bed/OPD availability, and resumable step 2–5 onboarding drafts.",
          },
          {
            tableName: "consultations, messages & prescriptions",
            engine: "MySQL 8.0",
            keyFields: "consultation_id, doctor_id (FK), patient_id (FK), digital_rx_payload",
            purpose: "Manages appointment bookings, follow-up patient chat threads, and signed Digital Rx records.",
          },
          {
            tableName: "medical_reports, lab_tests, lab_bookings & orders",
            engine: "MySQL 8.0 (ACID)",
            keyFields: "orders, pharmacy_orders, order_items, lab_bookings, health_records",
            purpose: "Stores diagnostic catalogs, PDF report paths, PHI medical vault files, and Razorpay server-calculated settlements.",
          },
        ],
      },
      apiFlow: {
        requestTrace: [
          "1. Portal UI (Customer :5173, Admin :5175, or Business :5176) attaches Bearer HS256 JWT / Supabase token and sends request to Gateway (:4000).",
          "2. Gateway applies Helmet headers + CORS checks and proxies prefix routes: /api/auth/* -> :4001, /api/doctors|appointments/* -> :4002, /api/labs|pharmacy|partner/* -> :4003, AI/Razorpay -> :5006.",
          "3. Target microservice runs JWT/RBAC middleware + IDOR entity ownership check and checks Redis 7 rate-limiter (OTP/auth).",
          "4. Parameterized mysql2/promise queries execute inside ACID transactions (or invoke Groq Llama 3 / Gemini Vision) and return JSON + Socket.IO status updates.",
        ],
        endpoints: [
          {
            method: "POST",
            route: "/api/auth/*",
            target: "Identity (:4001)",
            purpose: "User registration, password/OTP login, JWT issuance, and Supabase profile sync.",
            guard: "Public + express-rate-limit",
          },
          {
            method: "GET",
            route: "/api/doctors/dashboard/*",
            target: "Clinical (:4002)",
            purpose: "Doctor KPIs, on-call toggle, OPD appointments, Digital Rx signing, chat & payouts.",
            guard: "Bearer JWT + Doctor Ownership",
          },
          {
            method: "PUT",
            route: "/api/labs/dashboard/*",
            target: "Partner (:4003)",
            purpose: "Diagnostic lab stats, test package CRUD, home collection queue & PDF uploads.",
            guard: "Bearer JWT + Lab RBAC",
          },
          {
            method: "POST",
            route: "/api/pharmacy/*",
            target: "Partner (:4003)",
            purpose: "E-pharmacy catalog lookup, order dispatch, expiry inventory & bank settlements.",
            guard: "Public Read / Partner Write",
          },
          {
            method: "POST",
            route: "/api/partner/*",
            target: "Partner (:4003)",
            purpose: "PRG-* draft-resumable onboarding save, Super Admin KYC approval & hospital roster.",
            guard: "Optional Draft / Admin RBAC",
          },
          {
            method: "POST",
            route: "/api/ai/* · /api/payment/* · /api/emergency/*",
            target: "Core Engine (:5006)",
            purpose: "Dr. PraGo Llama 3 + Gemini Vision inference, Razorpay checkout verify, and 1-click SOS.",
            guard: "Server ACID Tx + HMAC Verify",
          },
        ],
      },
      screenshots: [
        {
          src: "/images/projects/prago-medical.jpg",
          title: "Multi-Portal Healthcare Ecosystem Visualization",
          caption:
            "Architectural overview connecting the Patient Super App, 4-Vertical Partner Portal (Doctors, Pharmacies, Hospitals, Labs), and Super Admin Console.",
          tag: "Ecosystem Overview",
        },
        {
          src: "/images/case-studies/prago-live.png",
          title: "Live Patient Super App Interface (Vercel)",
          caption:
            "Captured from prago-medical.vercel.app showing navigation across Find Doctors, Hospitals, Pharmacy, Emergency SOS, AI Health, and MediaPipe Camera Vitals / NutriScan entry points.",
          tag: "Live Patient Portal",
        },
        {
          src: "/images/case-studies/prago-brand.png",
          title: "PraGo Healthcare Identity Emblem",
          caption:
            "Official repository brand identity used across the Customer, Business Partner, and Super Admin Vite portals.",
          tag: "Brand Identity",
        },
      ],
      systemModules: [
        {
          name: "Patient App (apps/customer)",
          runtime: "React 19 + Vite 8 · Port 5173",
          responsibility:
            "Dr. PraGo AI chat, MediaPipe Camera Vitals & NutriScan AI, Doctor & Lab bookings, E-Pharmacy checkout, Medical Vault & 1-Click SOS.",
        },
        {
          name: "Super Admin Console (apps/admin)",
          runtime: "React 19 + Vite 8 · Port 5175",
          responsibility:
            "PRG-* Partner KYC approval queue, Doctor/Hospital/Pharmacy governance, Leaflet + Socket.IO delivery telemetry & Recharts analytics.",
        },
        {
          name: "Business & Partner Portal (apps/business)",
          runtime: "React 19 + Vite 8 · Port 5176",
          responsibility:
            "Category-specific dashboards for Doctors, Pharmacies, Hospitals & Diagnostic Labs with resume-anytime KYC onboarding.",
        },
        {
          name: "Central API Gateway",
          runtime: "Express Proxy · Port 4000",
          responsibility:
            "Unified CORS orchestration and prefix-based reverse proxying across microservices and upload storage.",
        },
        {
          name: "Identity, Clinical & Partner Services",
          runtime: "Node 22 Microservices · Ports 4001–4003",
          responsibility:
            "OTP/JWT issuance, DigitalRxModal signing, OPD schedules, test catalog CRUD, PDF lab uploads, inventory & payouts.",
        },
        {
          name: "Core Monolith & Data Layer",
          runtime: "Port 5006 · MySQL 8 · Redis 7",
          responsibility:
            "Groq Llama 3 + Gemini Vision AI pipelines, Razorpay settlement transactions, Emergency SOS, and Supabase Auth bridge.",
        },
      ],
      coreEngineering: [
        {
          title: "4-Vertical Partner Portals & KYC State Machine",
          summary:
            "Engineered tailored workflows for Doctors (/doctor-dashboard), Pharmacies (/pharmacy-dashboard), Hospitals (/partner/dashboard), and Labs (/lab-dashboard) without code duplication.",
          points: [
            "Resume-anytime KYC state machine (DRAFT -> UNDER_REVIEW -> APPROVED) in partner_applications keyed by email/user across steps 2–5.",
            "Shared PartnerShellLayout, PartnerOverviewWidgets, DigitalRxModal prescription signer, CSV appointment/ledger exports, and RoleApprovalRoute guards.",
          ],
        },
        {
          title: "Multimodal Clinical AI, Vitals & Patient Vault",
          summary:
            "Combined fast LLM reasoning, computer vision report scanning, and client-side landmark tracking.",
          points: [
            "Dr. PraGo AI (AIChat.jsx) pairing Groq Llama 3 low-latency inference with Google Gemini Vision for uploaded prescriptions and lab PDFs.",
            "Client-side Camera Vitals & NutriScan AI via @mediapipe/tasks-vision, authenticated PHI Medical Vault, and GPS 1-Click Emergency SOS.",
          ],
        },
        {
          title: "OWASP Hardening & Authoritative E-Pharmacy Checkout",
          summary:
            "Secured multi-tenant healthcare records and financial transactions across all microservices.",
          points: [
            "Server-calculated Razorpay totals inside MySQL ACID transactions (orders, pharmacy_orders, order_items) with cryptographic signature verification.",
            "HS256 JWT + Supabase Auth bridge, parameterized mysql2/promise statements, helmet headers, express-rate-limit on OTP/auth, and IDOR ownership guards.",
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: "Strangler Fig Microservice Boundary",
          rationale:
            "Isolated high-traffic auth, clinical scheduling, and partner catalog routes into independent Express services (:4001–:4003) while keeping AI, Razorpay checkout, and Emergency SOS routing cleanly through port :5006.",
        },
        {
          title: "Server-Authoritative MySQL ACID Checkout",
          rationale:
            "Calculated order totals strictly on the server inside parameterized MySQL 8.0 transactions with Razorpay signature verification rather than trusting client cart payloads.",
        },
        {
          title: "Unified NPM Workspaces Monorepo",
          rationale:
            "Sharing @prago/ui components and standardized .env microservice configs eliminated version drift across Customer, Admin, and Business React portals.",
        },
      ],
      challenges: [
        {
          challenge: "Preventing Cross-User Data Leaks (IDOR):",
          solution:
            "Sensitive medical reports, appointments, and pharmacy payouts needed strict isolation. Enforced JWT + Supabase middleware with entity ownership checks, parameterized mysql2/promise queries, Helmet headers, and OTP rate limits.",
        },
        {
          challenge: "Four Partner Roles Without Code Duplication:",
          solution:
            "Doctors, pharmacies, hospitals, and labs each needed unique workflows. Built a shared PartnerShellLayout, reusable widgets, and RoleApprovalRoute guards that unlock category dashboards cleanly after KYC approval.",
        },
        {
          challenge: "Splitting a Monolith Without Breaking Features:",
          solution:
            "Migrating auth and clinical routes risked breaking AI chat, Razorpay checkout, and SOS. Applied the Strangler Fig pattern at the Express Gateway (:4000) so extracted services (:4001–:4003) and Core (:5006) coexist smoothly.",
        },
        {
          challenge: "Tamper-Proof E-Pharmacy Checkout & Drafts:",
          solution:
            "Client-side cart totals and lost multi-step KYC forms caused trust and drop-off risks. Moved Razorpay pricing strictly server-side inside MySQL ACID transactions and persisted PRG-* onboarding drafts step-by-step by email.",
        },
      ],
      deploymentPipeline: {
        strategy:
          "NPM Workspaces Monorepo Orchestration, Docker Compose Data Services & Multi-Portal Production Builds",
        environments: [
          "Vercel Production Portal (prago-medical.vercel.app)",
          "Docker Compose (MySQL 8.0 prago_db & Redis 7)",
          "Isolated Per-Service .env Runtime (:4000–:4003, :5006)",
        ],
        steps: [
          "Configured root NPM Workspaces scripts: npm run dev boots all 5 backend services and all 3 React 19 Vite portals concurrently, or independently via dev:backend / dev:frontend.",
          "Provisioned MySQL 8.0 schema scripts (database/) and Redis 7 container orchestration in docker-compose.yml with matching shared JWT_SECRET isolation across service .env files.",
          "Verified portal-by-portal linting and Vite production bundles (npm --prefix apps/* run lint && build) prior to Vercel deployment.",
        ],
        notes:
          "Gateway /gateway-health liveness endpoint confirms reverse-proxy availability across Customer, Business, and Admin frontends.",
      },
      outcomesAndLearnings: [
        "Gained hands-on architectural experience applying the Strangler Fig pattern to split domain services cleanly out of an Express monolith.",
        "Practiced multi-tenant RBAC & OWASP security design around sensitive healthcare records and payment callbacks.",
        "Designed resilient multi-step stateful partner onboarding and role-based React shell abstractions.",
      ],
    },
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
    caseStudy: {
      role: "Graphics, Physics & Cross-Platform Game Engineer",
      architectureTag: "Three.js WebGL 2.0 · 0 MB Audio · PWA / APK / EXE",
      deploymentTarget: "GitHub Pages · Vercel · Android APK · Windows EXE",
      problemHeading: "Game Concept & Vision",
      solutionHeading: "Gameplay & Core Mechanics",
      lifecycleSummary:
        "Designed and engineered with Three.js (WebGL 2.0) and React 18 to feel fast, responsive, and arcade-crisp on both phones and laptops. Everything—from wet-asphalt clearcoat visuals to roaring engine acoustics—runs smoothly offline in a sub-250 KB gzipped bundle.",
      problem:
        "VELOCITY X is a high-speed cyber highway racing and police pursuit game set across a rain-slicked midnight expressway. The goal was to capture the thrill of dodging weaving traffic, slamming nitrous, and outrunning flanking highway patrol cruisers—with zero installs, instant launch, and locked 60–120 FPS performance across budget phones and desktops.",
      ideationGoals: [
        "Midnight Highway Racing & Nitro: Drive a PBR clearcoat supercar with responsive drift yaw, wet-asphalt reflections, particle exhaust flames, dynamic 64°–82° speed FOV, and dual-thumb or gyroscope tilt steering.",
        "Autonomous 8-Wave Slalom Traffic: Dodge 16 pooled vehicles (trucks, vans, SUVs, sedans) across 4 speed-tiered lanes (76–122 km/h) with 32m forward braking lookahead and a directional danger radar.",
        "Police Interceptor Chases & PIT Maneuvers: Outrun flashing highway patrol cruisers that flank blind spots and try to ram your rear quarter-panel—break contact by >75 meters to earn +1,000 Coin EVADED bonuses.",
        "0 MB Procedural Audio & Play-Anywhere Builds: Every RPM roar (800–8,500 RPM), turbo blow-off, tire skid, and Doppler siren is synthesized live via Web Audio API, shipping as an Offline PWA, Android APK, and Windows EXE.",
      ],
      architectureFlow:
        "Touch/Gyro Input Layer → Engine.ts WebGL 2.0 Render Loop (60–120 FPS) ↔ Slalom Traffic & Police AI → AudioManager (Web Audio Synth) + 20 Hz Telemetry Bridge → React 18 Mobile HUD",
      architecturePoints: [
        "Strictly decoupled the high-frequency Three.js WebGL 2.0 simulation loop (Engine.ts, RoadManager.ts, PlayerCar.ts) from the React 18 UI via a 20 Hz rate-limited Telemetry Bridge.",
        "Pre-allocated object pools for all 16 traffic vehicles, particle flames/sparks, AABB collision boxes, and scratch vectors guarantee zero GC pauses in requestAnimationFrame.",
        "Clamped DPR (1.75 max), instanced highway barriers/skyline geometry, and explicit .dispose() cleanup maintain 0 MB memory leak growth across 50+ race restarts.",
      ],
      architectureTiers: [
        {
          layerName: "01 · Hardware Sensor & Dual-Thumb Input Layer",
          protocol: "DOM Touch Pedals · DeviceOrientation Gyroscope · navigator.vibrate",
          tone: "client",
          nodes: [
            {
              title: "MobileControls & Gyro",
              subtitle: "Left steering, right Gas/Brake/NOS + low-pass filtered TiltManager",
              badge: "Touch + Sensor",
            },
            {
              title: "HapticsManager",
              subtitle: "Distinct vibration waveforms for near-misses, nitro boost & crashes",
              badge: "Android Hardware",
            },
          ],
        },
        {
          layerName: "02 · Core WebGL 2.0 Simulation Loop (60–120 FPS Locked)",
          protocol: "Zero-GC requestAnimationFrame · Clamped DPR (1.75) · <45 Draw Calls",
          tone: "engine",
          nodes: [
            {
              title: "Engine · Camera · PlayerCar",
              subtitle: "Rigid Z-chase lock, 64°–82° dynamic FOV & PBR clearcoat (0.22 rough)",
              badge: "Three.js Core",
            },
            {
              title: "TrafficManager & PoliceChase",
              subtitle: "16 pooled vehicles, 8-wave slalom, 32m raycasts & flanking PIT maneuvers",
              badge: "Autonomous AI",
            },
            {
              title: "RoadManager & Particles",
              subtitle: "Instanced skyline barriers, wet asphalt grain, nitro flames & crash sparks",
              badge: "Instanced Mesh",
            },
          ],
        },
        {
          layerName: "03 · Procedural Audio & 20 Hz Throttled HUD Bridge",
          protocol: "0 MB Web Audio Graph · Rate-Limited 20 Hz Telemetry Dispatcher",
          tone: "gateway",
          nodes: [
            {
              title: "AudioManager (Web Audio API)",
              subtitle: "Sawtooth/Triangle 800–8,500 RPM synth, Band-Pass turbo & Doppler sirens",
              badge: "0 MB Audio Assets",
            },
            {
              title: "React 18 Overlay & Mirror",
              subtitle: "MobileHUD.tsx, RearviewMirror.tsx radar, GarageModal & OTA Update toast",
              badge: "20 Hz Throttled UI",
            },
          ],
        },
        {
          layerName: "04 · Offline Persistence & Cross-Platform Distribution",
          protocol: "Cache-First SW · localStorage · Capacitor 8.5 · Electron 44",
          tone: "data",
          nodes: [
            {
              title: "Storage.ts & Cache-First SW",
              subtitle: "Airplane-mode asset cache (sw.js), unlocks, coins & race-safe version.json",
              badge: "<250 KB gzip PWA",
            },
            {
              title: "Native Android & Desktop",
              subtitle: "Capacitor Gradle SDK 35 APK + Electron IPC desktop installer",
              badge: "APK + EXE",
            },
          ],
        },
      ],
      databaseSchema: {
        primaryEngine: "Zero-Allocation In-Memory Object Pools + Storage.ts (localStorage)",
        cacheOrSecondary: "Cache-First Service Worker (public/sw.js) + OTA version.json",
        summary:
          "Because VELOCITY X runs 100% offline in Airplane Mode at 60–120 FPS, all simulation entities live in pre-allocated typed pools while progression and assets persist locally in browser cache and native storage.",
        entities: [
          {
            tableName: "Traffic & Particle Pools",
            engine: "In-Memory Runtime Pool",
            keyFields: "16 vehicle structs, lane velocity tier (0–3), AABB hitboxes, reusable Three.Vector3 scratch buffers",
            purpose: "Recycles active highway cars and particle emitters cleanly without triggering frame-time Garbage Collection.",
          },
          {
            tableName: "Storage.ts Profile Ledger",
            engine: "Browser localStorage / WebView",
            keyFields: "highScore, coinsBalance (+1,000 EVADED rewards), unlockedCars, paintClearcoat, underglowTint",
            purpose: "Persists player garage progression, supercar customization, and control preferences offline.",
          },
          {
            tableName: "Service Worker Cache (sw.js)",
            engine: "CacheStorage API",
            keyFields: "Draco decoders, Vite JS/CSS chunks (<250 KB gzip), manifest.json, icons",
            purpose: "Serves the entire 3D game instantaneously in Airplane Mode with zero network dependency.",
          },
          {
            tableName: "version.json Manifest",
            engine: "Cloud Edge OTA Check",
            keyFields: "version, buildTimestamp, releaseNotes (fetched with cache: 'no-store')",
            purpose: "Drives race-safe UpdateManager polling so updates trigger only in menus, never mid-pursuit.",
          },
        ],
      },
      apiFlow: {
        requestTrace: [
          "1. Touch / Gyroscope input streams into Engine.ts at native display refresh rate (60–120 Hz) alongside delta-clamped physics integration.",
          "2. TrafficManager casts 32m forward raycasts across 4 lanes while PoliceChase computes flanking vectors and lateral PIT momentum impulses.",
          "3. Engine dispatches RPM/velocity/throttle into AudioManager oscillators AND downsamples telemetry at 20 Hz across the bridge to update React MobileHUD & RearviewMirror.",
          "4. When parked in menus (non-racing state), UpdateManager polls /version.json with cache: 'no-store' to detect cloud OTA releases.",
        ],
        endpoints: [
          {
            method: "LOCAL",
            route: "requestAnimationFrame -> Engine.tick(dt)",
            target: "WebGL 2.0 Pipeline",
            purpose: "Executes physics, AABB collision checks, slalom pacing, and instanced rendering under <45 draw calls.",
            guard: "Pre-Allocated Zero-GC Pools",
          },
          {
            method: "LOCAL",
            route: "TelemetryBridge (20 Hz throttle)",
            target: "React 18 HUD",
            purpose: "Syncs speedometer, RPM, nitrous bar, RearviewMirror police distance & danger advice.",
            guard: "Rate-Limited DOM Isolation",
          },
          {
            method: "LOCAL",
            route: "AudioContext -> Oscillator & BiquadFilter",
            target: "AudioManager.ts",
            purpose: "Synthesizes 800–8,500 RPM roar, Band-Pass turbo blow-off, Doppler sirens & skids in 0 MB.",
            guard: "Auto-Dispose on Pause/Blur",
          },
          {
            method: "GET",
            route: "/version.json (cache: 'no-store')",
            target: "UpdateManager.ts",
            purpose: "Detects fresh GitHub Pages / Vercel deployments and triggers a 4s UpdateNotification reload.",
            guard: "Deferred During Active Race",
          },
          {
            method: "IPC",
            route: "electron/preload.cjs <-> main.cjs",
            target: "Electron / Capacitor Bridge",
            purpose: "Connects fullscreen window lifecycle & Android navigator.vibrate hardware APIs.",
            guard: "Context-Isolated IPC",
          },
        ],
      },
      screenshots: [
        {
          src: "/images/case-studies/velocity-live.png",
          title: "Live WebGL 2.0 Cyber Highway Launcher",
          caption:
            "Captured directly from indrajitkumar23541-a11y.github.io/VELOCITY-X showing Quick Race instant launch, Garage & Tracks, and standalone PWA Install trigger.",
          tag: "Live WebGL Build",
        },
        {
          src: "/images/case-studies/velocity-splash.webp",
          title: "VELOCITY X Midnight Expressway Key Art",
          caption:
            "Official game splash asset showcasing PBR automotive clearcoat lacquer reflections, wet asphalt rain effects, and nitrous exhaust burst.",
          tag: "Official Game Asset",
        },
        {
          src: "/images/projects/velocity-x.jpg",
          title: "Editorial Supercar & Pursuit Showcase",
          caption:
            "Portfolio showcase frame matching the studio OLED bronze visual palette.",
          tag: "Portfolio Showcase",
        },
      ],
      systemModules: [
        {
          name: "Engine & CameraManager",
          runtime: "Engine.ts · CameraManager.ts",
          responsibility:
            "Tick coordinator, adaptive DPR clamping, rigid Z-chase camera lock, and speed-responsive 64°–82° dynamic FOV.",
        },
        {
          name: "PlayerCar & RoadManager",
          runtime: "PlayerCar.ts · RoadManager.ts",
          responsibility:
            "Automotive PBR clearcoat lacquer (0.22 roughness), drift yaw suspension, wet asphalt reflections & instanced city skyline.",
        },
        {
          name: "TrafficManager AI",
          runtime: "TrafficManager.ts",
          responsibility:
            "16 pooled vehicles across 4 velocity lanes (76–122 km/h), 8-wave slalom generator & 32m forward braking raycast lookahead.",
        },
        {
          name: "PoliceChase Interceptor",
          runtime: "PoliceChase.ts",
          responsibility:
            "Dynamic pursuit spawning, blind-spot flanking, lateral PIT maneuvers, red/blue strobe illumination & +1,000 Coin EVADED state machine.",
        },
        {
          name: "Procedural Audio & Haptics",
          runtime: "AudioManager.ts · HapticsManager.ts",
          responsibility:
            "0 MB Web Audio API synthesis (800–8,500 RPM oscillators, turbo blow-off, Doppler sirens, skids) + Android navigator.vibrate.",
        },
        {
          name: "Mobile HUD & OTA Cloud Updater",
          runtime: "MobileHUD.tsx · UpdateManager.ts",
          responsibility:
            "Digital speedometer, tactical RearviewMirror.tsx, directional radar, 3D GarageModal & race-safe version.json OTA updater.",
        },
      ],
      coreEngineering: [
        {
          title: "Autonomous 8-Wave Slalom & Police PIT AI",
          summary:
            "Engineered intelligent highway pacing and aggressive law-enforcement pursuit mechanics.",
          points: [
            "8-wave staggered slalom traffic across 4 speed-tiered lanes guarantees at least 2 open escape corridors at all forward distances.",
            "32m forward lookahead braking prevents vehicle mesh overlap, while PoliceChase flanks blind spots and executes physical PIT maneuvers until you evade by >75 meters or get BUSTED.",
          ],
        },
        {
          title: "100% Procedural Web Audio Engine (0 MB Assets)",
          summary:
            "Synthesized the full acoustic experience mathematically in-browser with zero external audio downloads.",
          points: [
            "Multi-oscillator Sawtooth/Triangle/Square engine roar tracking 800–8,500 RPM dynamically through a Low-Pass throttle filter.",
            "Band-Pass white-noise turbo blow-off valves, 480–1120 Hz LFO Doppler police sirens, tire asphalt skids, and clean node disposal on pause/blur.",
          ],
        },
        {
          title: "Mobile Ergonomics, Gyroscope & Safe-Area UX",
          summary:
            "Built mobile-first hardware polish alongside instant desktop playability.",
          points: [
            "Dual-thumb cockpit layout (steering left, gas/brake/NOS right), low-pass filtered gyroscope tilt steering, and safe-area-inset-* protection for camera cutouts.",
            "Tactical digital RearviewMirror displaying pursuing cruisers + forward distance danger alerts (STEER LEFT / STEER RIGHT).",
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: "100% Procedural Web Audio API Engine",
          rationale:
            "Synthesizing RPM roar, turbo blow-off, skids, and Doppler sirens in real time saved 15–30 MB of audio assets and guaranteed instant sound startup offline.",
        },
        {
          title: "Pre-Allocated Object Pooling & 20 Hz Throttled HUD",
          rationale:
            "Recycling traffic and particle meshes while rate-limiting React state updates prevents the 60–120 FPS WebGL render loop from stalling on DOM reconciliation.",
        },
        {
          title: "Race-Safe OTA UpdateManager",
          rationale:
            "Polled version.json with cache: 'no-store' and deferred reload prompts whenever the player is actively driving so high-speed chases are never interrupted.",
        },
      ],
      challenges: [
        {
          challenge: "Mobile Frame-Time Camera Jitter:",
          solution:
            "Spring-lagged interpolation caused subtle forward/backward shaking between the chase camera and supercar. Locked Z-axis tracking rigidly to the chassis inside CameraManager while keeping smooth 64°–82° dynamic FOV and body roll.",
        },
        {
          challenge: "Unfair 4-Lane Traffic Blockades:",
          solution:
            "Random spawning occasionally boxed players into impassable walls of cars. Built an 8-wave staggered slalom generator paired with 32m forward braking raycasts to guarantee at least two open escape corridors.",
        },
        {
          challenge: "React HUD Re-Renders Stalling the GPU:",
          solution:
            "Pushing speedometer and nitro updates every animation frame choked mobile CPUs. Isolated the Three.js tick loop behind a 20 Hz rate-limited Telemetry Bridge so WebGL runs freely while React updates smoothly.",
        },
        {
          challenge: "Interrupting Active Races During Updates:",
          solution:
            "Aggressive Service Worker reloads could break a high-speed pursuit mid-run. Engineered a race-safe UpdateManager that polls version.json (no-store) and defers the 4s reload toast until the player returns to menus.",
        },
      ],
      deploymentPipeline: {
        strategy:
          "Cache-First Offline PWA + Automated GitHub Actions CI/CD for Web, Android APK & Windows EXE",
        environments: [
          "GitHub Pages & Vercel Edge (<250 KB gzip Bundle)",
          "100% Airplane-Mode Offline PWA (public/sw.js)",
          "Native Android APK (Capacitor 8.5 · Gradle SDK 35)",
          "Windows Desktop Installer (Electron 44 · dist:win)",
        ],
        steps: [
          "Engineered Vite tree-shaking and Draco mesh decoding into a sub-250 KB gzipped bundle with a Cache-First Service Worker (sw.js) and standalone landscape PWA manifest.",
          "Automated CI/CD via .github/workflows/deploy.yml to deploy static web builds to GitHub Pages/Vercel alongside cloud Android APK compilation.",
          "Synced web bundles into native Capacitor 8.5 Android assets (npx cap sync android -> ./gradlew assembleDebug) and Electron 44 desktop installers (npm run dist:win).",
        ],
        notes:
          "Includes an integrated Over-The-Air cloud UpdateNotification toast with a 4-second reload countdown when new releases land on GitHub Pages or Vercel.",
      },
      outcomesAndLearnings: [
        "Mastered frame-budget discipline in WebGL: avoiding heap allocations in tick loops, keeping draw calls low via instancing, and decoupling React UI updates.",
        "Built real-time DSP audio synthesis graphs from scratch using the Web Audio API without external asset overhead.",
        "Shipped a single codebase across Browser PWA, Android native shell, and Windows Electron desktop binaries via GitHub Actions.",
      ],
    },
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
    caseStudy: {
      role: "Applied AI & Generative Pipeline Engineer",
      architectureTag: "PyTorch · Stable Diffusion · Gradio UI",
      deploymentTarget: "Local CUDA Workstation · Cross-Platform Venv Bootstrap",
      problemHeading: "Studio Overview & Vision",
      solutionHeading: "Creative Workflow & Core Features",
      lifecycleSummary:
        "Built on Python 3.10+, PyTorch/CUDA, and Gradio to turn raw Stable Diffusion models into a clean, interactive browser workspace running locally at 127.0.0.1:7860—complete with one-click setup scripts and CPU fallback.",
      problem:
        "Promptly-AI is a private, local AI image generation and editing studio designed for artists, developers, and learners who want full creative control over Stable Diffusion without per-image cloud API costs or complex CLI flags. It brings prompt engineering, masked editing, custom style training, and portrait restoration together in one approachable web interface.",
      ideationGoals: [
        "Generation & Masked Editing Modes: Run txt2img from text prompts, transform existing visuals with img2img, refine specific areas using Inpainting, and expand canvas borders seamlessly with Outpainting.",
        "Precision Prompt & Comparison Controls: Fine-tune emphasis with weighted syntax like (keyword:1.2), lock deterministic seeds, and generate X/Y/Z Plot comparison grids across samplers, prompts, and CFG values.",
        "Low-VRAM Style Customization: Train and apply lightweight Textual Inversion embeddings to teach Stable Diffusion new art styles or subjects without expensive full-model GPU fine-tuning.",
        "Upscaling & Face Restoration Pipeline: Enhance resolution via RealESRGAN, ESRGAN, SwinIR, and LDSR, paired with built-in GFPGAN and CodeFormer face repair directly inside the studio.",
      ],
      architectureFlow:
        "Gradio Web Dashboard (127.0.0.1:7860) → Python 3.10+ Backend (launch.py) → PyTorch / CUDA Diffusion Engine → RealESRGAN / SwinIR Upscalers + GFPGAN / CodeFormer",
      architecturePoints: [
        "Unified interactive Gradio web dashboard routing prompt matrices, seed locking, mask coordinates, and sampler choices into Python launch orchestration.",
        "Core PyTorch / CUDA synthesis pipeline executing txt2img, img2img, masked Inpainting, border-extending Outpainting, and Textual Inversion embeddings with automatic CPU fallback.",
        "Decoupled post-processing enhancement stage combining neural upscaling (RealESRGAN, ESRGAN, SwinIR, LDSR) with facial artifact repair (GFPGAN and CodeFormer).",
      ],
      architectureTiers: [
        {
          layerName: "01 · Interactive Gradio Web Studio",
          protocol: "HTTP Localhost (:7860) · Gradio Block State & Canvas Masking",
          tone: "client",
          nodes: [
            {
              title: "Gradio Control Workspace",
              subtitle: "txt2img, img2img, Inpaint/Outpaint masks, X/Y/Z Plot Matrix & Extras",
              badge: "127.0.0.1:7860",
            },
          ],
        },
        {
          layerName: "02 · Python Orchestration & Prompt Parser",
          protocol: "Python 3.10+ Runtime · Venv Isolation · Attention Parser",
          tone: "gateway",
          nodes: [
            {
              title: "launch.py Orchestrator",
              subtitle: "Weighted (keyword:1.2) parser, sampler scheduler (Euler a, etc.) & CUDA/CPU selector",
              badge: "Python Backend",
            },
          ],
        },
        {
          layerName: "03 · Latent Diffusion & Neural Restoration Pipeline",
          protocol: "PyTorch / CUDA Tensor Inference · Post-Process Enhancement Chain",
          tone: "engine",
          nodes: [
            {
              title: "Stable Diffusion Engine",
              subtitle: "PyTorch UNet/CLIP/VAE latent denoising + Textual Inversion embeddings",
              badge: "PyTorch / CUDA",
            },
            {
              title: "Neural Upscalers",
              subtitle: "Super-resolution scaling via RealESRGAN, ESRGAN, SwinIR & LDSR",
              badge: "Upscaling Stage",
            },
            {
              title: "Face Restoration",
              subtitle: "Automated portrait detail repair powered by GFPGAN & CodeFormer",
              badge: "Face Fixers",
            },
          ],
        },
        {
          layerName: "04 · Local Checkpoints, Embeddings & Output Store",
          protocol: "Local Filesystem Checkpoints · PNG Info EXIF Metadata",
          tone: "data",
          nodes: [
            {
              title: "Model & Embedding Weights",
              subtitle: "Stable Diffusion checkpoints, Textual Inversion tokens & GFPGAN weights",
              badge: "Local Models/",
            },
            {
              title: "EXIF-Tagged Outputs",
              subtitle: "Generated PNG/ZIP batches embedded with prompt, seed, steps & CFG Scale",
              badge: "PNG Info Metadata",
            },
          ],
        },
      ],
      databaseSchema: {
        primaryEngine: "Local Checkpoint Registry + PNG Info Metadata Embedding",
        cacheOrSecondary: "Isolated Python venv + CUDA VRAM Tensor Cache",
        summary:
          "Operates statelessly without a remote database server—persisting full reproducibility metadata (prompt, negative prompt, seed, CFG scale, sampler, model hash) directly inside generated PNG headers and local embedding files.",
        entities: [
          {
            tableName: "Base Checkpoints (.ckpt / .safetensors)",
            engine: "Local Model Store",
            keyFields: "Model hash, UNet weights, CLIP text encoder, VAE weights",
            purpose: "Selects photorealistic or stylized diffusion backbone directly from the Gradio top checkpoint switcher.",
          },
          {
            tableName: "Textual Inversion Embeddings",
            engine: "modules/textual_inversion",
            keyFields: "Learned token vector, step count, base model compatibility",
            purpose: "Injects custom visual concepts into CLIP prompt encoding with minimal consumer GPU VRAM overhead.",
          },
          {
            tableName: "PNG Info Recipe Metadata",
            engine: "Image EXIF Chunks",
            keyFields: "Prompt, Steps, Sampler, CFG Scale, Seed, Size, Model Hash, Timing",
            purpose: "Guarantees 1-click Send-to-txt2img / Send-to-img2img reproducibility from any previously generated artwork.",
          },
        ],
      },
      apiFlow: {
        requestTrace: [
          "1. Creator configures prompt, negative prompt, attention weights (keyword:1.2), sampler (e.g. Euler a), steps, CFG scale, and seed in Gradio.",
          "2. launch.py parses weights/tokens and invokes PyTorch/CUDA Stable Diffusion latent denoising (or CPU fallback if CUDA unavailable).",
          "3. Decoded image optionally passes into RealESRGAN/SwinIR/LDSR upscalers and GFPGAN/CodeFormer face restoration modules.",
          "4. Output previews render alongside embedded generation parameters (seed, VRAM metrics, inference seconds) with 1-click Send to img2img / inpaint / extras.",
        ],
        endpoints: [
          {
            method: "POST",
            route: "Gradio txt2img -> PyTorch Sampler",
            target: "Diffusion Core",
            purpose: "Generates base 512x512+ batch images from weighted text prompts and deterministic seeds.",
            guard: "Isolated venv · VRAM Guard",
          },
          {
            method: "POST",
            route: "Gradio img2img / Inpaint Canvas",
            target: "Masked Diffusion",
            purpose: "Re-samples masked image regions cleanly while preserving surrounding composition.",
            guard: "Deterministic Seed Sync",
          },
          {
            method: "POST",
            route: "Extras -> RealESRGAN / SwinIR + GFPGAN / CodeFormer",
            target: "Enhancement Pipeline",
            purpose: "Multiplies image resolution and repairs distorted facial landmarks cleanly after generation.",
            guard: "Post-Sampling Isolation",
          },
          {
            method: "LOCAL",
            route: "webui-user.bat / ./webui.sh -> launch.py",
            target: "Bootstrap Runtime",
            purpose: "Provisions Python 3.10 venv, installs PyTorch + Gradio deps, and binds 127.0.0.1:7860.",
            guard: "Localhost Loopback Bind",
          },
        ],
      },
      screenshots: [
        {
          src: "/images/case-studies/promptly-ui.png",
          title: "Promptly-AI Gradio Studio Interface (Repository Capture)",
          caption:
            "Actual screenshot from the Promptly-AI repository displaying the txt2img workspace, Euler a sampling controls, CFG scale, live batch outputs, and PyTorch CUDA telemetry.",
          tag: "Repository UI Capture",
        },
        {
          src: "/images/projects/promptly-ai.jpg",
          title: "Latent Diffusion & Geometric Synthesis Artwork",
          caption:
            "Editorial showcase framing Promptly-AI's prompt-to-image synthesis, inpainting, and post-processing pipeline.",
          tag: "Portfolio Showcase",
        },
      ],
      systemModules: [
        {
          name: "Gradio Studio Frontend",
          runtime: "Gradio Web UI · 127.0.0.1:7860",
          responsibility:
            "Interactive canvas tabs for txt2img, img2img, Inpainting/Outpainting masks, sampler controls & X/Y/Z prompt grids.",
        },
        {
          name: "Python Backend Orchestrator",
          runtime: "Python 3.10+ · launch.py",
          responsibility:
            "Handles venv verification, dependency loading, CUDA/CPU hardware acceleration selection & model routing.",
        },
        {
          name: "Diffusion & Embedding Core",
          runtime: "PyTorch / Stable Diffusion",
          responsibility:
            "Runs text-guided latent diffusion, weighted prompt parsing like (keyword:1.2) & lightweight Textual Inversion tokens.",
        },
        {
          name: "Upscaling & Face Restoration",
          runtime: "RealESRGAN · GFPGAN · CodeFormer",
          responsibility:
            "Enhances resolution via RealESRGAN/ESRGAN/SwinIR/LDSR and repairs facial geometry cleanly after image generation.",
        },
      ],
      coreEngineering: [
        {
          title: "Precision Generation & Prompt Control Tools",
          summary:
            "Gave creators deterministic iteration controls instead of one-shot black-box prompts.",
          points: [
            "txt2img & img2img workflows with seed locking, Inpainting masks for local edits, and Outpainting to expand canvas borders.",
            "Weighted attention syntax like (keyword:1.2) alongside multi-dimensional Prompt Matrix & X/Y/Z Plots to benchmark prompts, seeds, and samplers side-by-side.",
          ],
        },
        {
          title: "Low-VRAM Customization & Post-Processing",
          summary:
            "Enabled custom visual concepts and sharp high-resolution portrait exports on consumer hardware.",
          points: [
            "Textual Inversion embeddings teach Stable Diffusion new art styles or concepts using minimal VRAM.",
            "Dedicated neural upscalers (RealESRGAN, ESRGAN, SwinIR, LDSR) paired with GFPGAN and CodeFormer face fixers.",
          ],
        },
      ],
      engineeringDecisions: [
        {
          title: "Local PyTorch / CUDA Execution Over Cloud-Only APIs",
          rationale:
            "Built around local GPU execution with deterministic seed control, Textual Inversion embeddings, and zero recurring per-image inference cost while supporting automatic CPU fallback.",
        },
        {
          title: "Separated Upscaling & Face Repair Pipeline",
          rationale:
            "Keeping GFPGAN/CodeFormer and RealESRGAN decoupled from initial diffusion sampling lets artists refine resolution and facial details without discarding strong compositions.",
        },
      ],
      challenges: [
        {
          challenge: "Consumer GPU VRAM Exhaustion:",
          solution:
            "Full-model fine-tuning quickly crashes consumer GPUs. Integrated lightweight Textual Inversion token embeddings so custom styles and objects train cleanly with minimal VRAM usage.",
        },
        {
          challenge: "Complex Windows & Linux Setup:",
          solution:
            "Manual Python, PyTorch, and CUDA mismatches broke first-time runs. Automated virtual environment bootstrap scripts (webui-user.bat and webui.sh) that provision dependencies and model paths cleanly on launch.",
        },
        {
          challenge: "Distorted Faces & Low Base Resolution:",
          solution:
            "Base 512px diffusion outputs often blur eyes or small portraits. Separated post-processing into dedicated RealESRGAN/SwinIR upscalers and GFPGAN/CodeFormer face restoration stages without re-running base generation.",
        },
        {
          challenge: "Losing Winning Prompts & Seeds:",
          solution:
            "Tracking dozens of sampler/CFG combinations manually slowed iteration. Relied on embedded PNG Info recipe metadata so any generated image can reload its exact prompt, seed, and steps into txt2img/img2img.",
        },
      ],
      deploymentPipeline: {
        strategy:
          "Automated Virtual Environment Bootstrap for Windows & Linux/macOS Workstations",
        environments: [
          "Windows Workstation (webui-user.bat)",
          "Linux / macOS Terminal (./webui.sh)",
          "NVIDIA CUDA GPU or Automatic CPU Fallback",
        ],
        steps: [
          "Cloned with Python 3.10.6+ and Git prerequisites.",
          "First execution of webui-user.bat (Windows) or ./webui.sh (Linux/Mac) automatically provisions an isolated Python venv, installs PyTorch/Gradio dependencies, and downloads base model weights.",
          "Launches the local inference server cleanly at http://127.0.0.1:7860 with MIT-licensed open setup.",
        ],
        notes:
          "Designed for reproducible local AI deployment without requiring cloud GPU subscriptions.",
      },
      outcomesAndLearnings: [
        "Learned practical memory/VRAM trade-offs between full model weights and lightweight Textual Inversion token embeddings.",
        "Engineered cross-platform OS bootstrap scripts so complex PyTorch + CUDA setups launch with a single click.",
        "Understood multi-stage generative pipelines combining latent diffusion, neural super-resolution, and facial restoration.",
      ],
    },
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
    githubUrl: "https://github.com/indrajitkumar23541-a11y/Promptly-AI",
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

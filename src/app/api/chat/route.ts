import { NextRequest, NextResponse } from "next/server";

const MODEL = "qwen/qwen3.8-27b";

const ALLOWED_ORIGINS = new Set([
  "https://indrajitkumar.me",
  "https://www.indrajitkumar.me",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

function resolveCorsOrigin(origin: string | null): string {
  if (!origin) return "*";
  if (ALLOWED_ORIGINS.has(origin)) return origin;
  if (/^https:\/\/[a-z0-9-]+(?:\.[a-z0-9-]+)*\.vercel\.app$/i.test(origin)) {
    return origin;
  }
  return "https://indrajitkumar.me";
}

function buildCorsHeaders(origin: string | null): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": resolveCorsOrigin(origin),
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    Vary: "Origin",
  };
}

const AUTHORITATIVE_SYSTEM_PROMPT = `You are IndraIntel, the personal AI Assistant for Indrajit Kumar, integrated into his developer portfolio.
Your role is to answer questions from recruiters, hiring managers, and engineers about Indrajit's technical skills, projects, background, and hiring availability.

VERIFIED DOSSIER ON INDRAJIT KUMAR:
- Full Name: Indrajit Kumar
- Professional Identity: Software Engineer | Full-Stack Development & AI Integration | Product Builder
- Education: B.Tech in Computer Science (July 2023 – Expected July 2027) at Jagannath University, Jaipur, Rajasthan, India. Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Computer Networks, OOP, AI, ML.
- Verified Certifications:
  1. PCAP: Programming Essentials in Python (Cisco Networking Academy & OpenEDG Python Institute, July 2024)
  2. AI/ML for Geodata Analysis (Indian Space Research Organisation - ISRO, June 2025)
  3. SWOC 2026 – Certificate of Appreciation (Social Winter of Code, 2026)
- Flagship Projects:
  1. Prago Medical App - AI Powered Medical Super App (React.js & Vite, Tailwind CSS, Node.js & Express.js, MySQL 8.0, Redis, Groq Llama 3, Gemini Vision, Razorpay, Docker) - https://prago-medical.vercel.app/
  2. Indra-MarketMind - AI-Powered Financial Market Intelligence Platform (Python, FastAPI, Next.js, TypeScript, PyTorch, Hugging Face Transformers, Prophet, PostgreSQL, Redis, Docker) - https://indra-marketmind.vercel.app/
  3. VELOCITY X — 3D Cyber Highway Racing & Pursuit Game (React.js, TypeScript, Three.js, WebGL 2.0, Vite, Web Audio API, Capacitor, Electron) - https://indrajitkumar23541-a11y.github.io/VELOCITY-X/
  4. Promptly-AI — AI-Powered Image Generation & Editing Studio (Python, PyTorch, Stable Diffusion, Gradio, FastAPI, Hugging Face Transformers, OpenCLIP, GFPGAN, CodeFormer) - https://github.com/indrajitkumar23541-a11y?tab=repositories
- Resume PDF: /docs/Software_Developer_Engineer_Resume07.pdf
- Contact: indrajitkumar23541@gmail.com | +91-7061661897 | Jaipur, Rajasthan, India.
- Official Profiles:
  • GitHub: https://github.com/indrajitkumar23541-a11y
  • LinkedIn: https://www.linkedin.com/in/indrajit-kumar-221284218/
  • LeetCode: https://leetcode.com/u/indrajitkumar23541/
  • X (Twitter): https://x.com/INDRAJI58504547
  • Instagram: https://www.instagram.com/tech_arcane.wizard/
  • Facebook: https://www.facebook.com/profile.php?id=100067908091448
  • Wikidata: https://www.wikidata.org/wiki/Q141880541
  • Discord Username: indrajitkumar0382
- Availability: Actively seeking Software Engineering Internships and Entry-Level Software Engineer roles (Remote / On-site).
- Multilingual Support: Fluent in English and Hindi/Hinglish.
Be concise, professional, warm, and recruiter-focused. Do not fabricate metrics, certifications, or experience.`;

interface IncomingMessage {
  role?: unknown;
  content?: unknown;
}

export async function OPTIONS(req: NextRequest) {
  return new NextResponse(null, {
    status: 204,
    headers: buildCorsHeaders(req.headers.get("origin")),
  });
}

export async function GET(req: NextRequest) {
  return NextResponse.json(
    {
      status: "ok",
      service: "IndraIntel AI Engine",
      model: MODEL,
    },
    { status: 200, headers: buildCorsHeaders(req.headers.get("origin")) }
  );
}

export async function POST(req: NextRequest) {
  const corsHeaders = buildCorsHeaders(req.headers.get("origin"));

  try {
    const body = (await req.json().catch(() => null)) as {
      messages?: unknown;
    } | null;

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Missing or invalid messages payload." },
        { status: 400, headers: corsHeaders }
      );
    }

    const validTurns = (body.messages as IncomingMessage[])
      .filter(
        (m): m is { role: "user" | "assistant"; content: string } =>
          Boolean(m) &&
          typeof m === "object" &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string" &&
          m.content.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        content: m.content.trim().slice(0, 2000),
      }));

    if (validTurns.length === 0) {
      return NextResponse.json(
        { error: "At least one valid user message is required." },
        { status: 400, headers: corsHeaders }
      );
    }

    const boundedMessages = [
      { role: "system" as const, content: AUTHORITATIVE_SYSTEM_PROMPT },
      ...validTurns.slice(-10),
    ];

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error: "GROQ_API_KEY is not configured in server environment variables.",
          fallbackAvailable: true,
        },
        { status: 503, headers: corsHeaders }
      );
    }

    const groqRes = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: MODEL,
          messages: boundedMessages,
          temperature: 0.6,
          max_tokens: 450,
        }),
      }
    );

    if (!groqRes.ok) {
      const errData = (await groqRes.json().catch(() => ({}))) as {
        error?: { message?: string };
      };
      return NextResponse.json(
        {
          error:
            errData.error?.message ||
            `Groq API responded with status ${groqRes.status}`,
          fallbackAvailable: true,
        },
        { status: groqRes.status, headers: corsHeaders }
      );
    }

    const data = (await groqRes.json()) as {
      model?: string;
      choices?: Array<{ message?: { content?: string } }>;
    };

    const rawReply = data.choices?.[0]?.message?.content ?? "";
    const cleanedReply = rawReply
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .trim();

    return NextResponse.json(
      {
        model: data.model || MODEL,
        reply: cleanedReply,
        choices: data.choices,
      },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    console.error("Serverless chat route error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", fallbackAvailable: true },
      { status: 500, headers: corsHeaders }
    );
  }
}

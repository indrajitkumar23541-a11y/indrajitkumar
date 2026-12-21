import { NextRequest, NextResponse } from "next/server";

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

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
  _gotcha?: unknown;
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
      service: "Indrajit Portfolio Contact Gateway",
    },
    { status: 200, headers: buildCorsHeaders(req.headers.get("origin")) }
  );
}

export async function POST(req: NextRequest) {
  const corsHeaders = buildCorsHeaders(req.headers.get("origin"));

  try {
    const body = (await req.json().catch(() => null)) as ContactPayload | null;
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400, headers: corsHeaders }
      );
    }

    // Honeypot anti-spam check
    if (body.website || body._gotcha) {
      return NextResponse.json(
        { success: true, message: "Inquiry received." },
        { status: 200, headers: corsHeaders }
      );
    }

    const cleanName = typeof body.name === "string" ? body.name.trim().slice(0, 100) : "";
    const cleanEmail = typeof body.email === "string" ? body.email.trim().slice(0, 120) : "";
    const cleanSubject =
      typeof body.subject === "string" && body.subject.trim()
        ? body.subject.trim().slice(0, 150)
        : "Portfolio Contact";
    const cleanMessage =
      typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "";

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400, headers: corsHeaders }
      );
    }

    if (cleanName.length < 2 || cleanMessage.length < 5) {
      return NextResponse.json(
        {
          success: false,
          error: "Please provide valid text for name and message.",
        },
        { status: 400, headers: corsHeaders }
      );
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400, headers: corsHeaders }
      );
    }

    const browserOrigin =
      req.headers.get("origin") ||
      req.headers.get("referer") ||
      "https://indrajitkumar.me";
    const browserReferer =
      req.headers.get("referer") ||
      req.headers.get("origin") ||
      "https://indrajitkumar.me/";

    const gatewayRes = await fetch(
      "https://formsubmit.co/ajax/indrajitkumar23541@gmail.com",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: browserOrigin,
          Referer: browserReferer,
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          _subject: `Portfolio Inquiry from ${cleanName}: ${cleanSubject}`,
          subject: cleanSubject,
          message: cleanMessage,
          _template: "table",
          _captcha: "false",
        }),
      }
    );

    const data = (await gatewayRes.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
      error?: unknown;
    };

    const msgStr = typeof data.message === "string" ? data.message.toLowerCase() : "";
    const hasNegativeSignal =
      !gatewayRes.ok ||
      data.success === "false" ||
      data.success === false ||
      Boolean(data.error) ||
      /fail|error|unable|reject|invalid|blocked|spam/i.test(msgStr);

    const hasPositiveSignal =
      data.success === "true" ||
      data.success === true ||
      (msgStr.includes("successfully") && !hasNegativeSignal) ||
      (msgStr.includes("check your email") && !hasNegativeSignal);

    if (!gatewayRes.ok || hasNegativeSignal || !hasPositiveSignal) {
      return NextResponse.json(
        {
          success: false,
          error:
            typeof data.message === "string" && data.message
              ? data.message
              : "Message transmission failed at email gateway. Please try again or email directly.",
        },
        { status: 400, headers: corsHeaders }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Message processed and dispatched successfully.",
      },
      { status: 200, headers: corsHeaders }
    );
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500, headers: corsHeaders }
    );
  }
}

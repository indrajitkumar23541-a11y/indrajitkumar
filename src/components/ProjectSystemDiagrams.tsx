"use client";

import { useState } from "react";

type DiagramTab = "architecture" | "workflow" | "deployment" | "db";

interface NodeSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  cylinder?: boolean;
  accent?: boolean;
}

interface GroupSpec {
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface EdgeSpec {
  d: string;
  bidirectional?: boolean;
}

interface DiagramSpec {
  width: number;
  height: number;
  groups: GroupSpec[];
  nodes: NodeSpec[];
  edges: EdgeSpec[];
}

type ProjectDiagrams = Record<DiagramTab, DiagramSpec>;

const DIAGRAMS: Record<string, ProjectDiagrams> = {
  /* ========================================================================
   * 1. INDRA-MARKETMIND — Event-Driven 10-Microservice Quant Mesh
   *    Verified from: services/* (11 dirs), dashboard/, frontend/, k8s/
   * ======================================================================== */
  "Indra-MarketMind": {
    architecture: {
      width: 820,
      height: 616,
      groups: [
        { label: "Clients", x: 60, y: 18, w: 700, h: 86 },
        { label: "Edge & Auth Proxy", x: 215, y: 136, w: 390, h: 82 },
        { label: "API Gateway", x: 245, y: 248, w: 330, h: 78 },
        { label: "10 Async FastAPI Microservices (services/*)", x: 30, y: 356, w: 760, h: 126 },
        { label: "Polyglot Persistence & Feeds", x: 68, y: 512, w: 684, h: 90 },
      ],
      nodes: [
        { id: "c1", x: 80, y: 44, w: 152, h: 44, label: "Next.js 16 UI", sub: "16 App Routes" },
        { id: "c2", x: 248, y: 44, w: 152, h: 44, label: "Android APK", sub: "Capacitor PWA" },
        { id: "c3", x: 416, y: 44, w: 152, h: 44, label: "Streamlit Lab", sub: "dashboard/ :8501" },
        { id: "c4", x: 584, y: 44, w: 156, h: 44, label: "REST / Bot API", sub: "External Clients" },

        {
          id: "edge",
          x: 240,
          y: 158,
          w: 340,
          h: 48,
          label: "Vercel Edge + Clerk Auth",
          sub: "CSP · HSTS · Rate Limits · Proxy",
          accent: true,
        },

        {
          id: "gw",
          x: 270,
          y: 268,
          w: 280,
          h: 46,
          label: "FastAPI Gateway (:8000)",
          sub: "CORS · Validation · Multiplexer",
          accent: true,
        },

        // Row 1 of real services/*
        { id: "s1", x: 50, y: 378, w: 136, h: 42, label: "data_ingestion", sub: "News · Quotes" },
        { id: "s2", x: 196, y: 378, w: 136, h: 42, label: "sentiment", sub: "FinBERT · RoBERTa" },
        { id: "s3", x: 342, y: 378, w: 136, h: 42, label: "analytics", sub: "Granger · Corr" },
        { id: "s4", x: 488, y: 378, w: 136, h: 42, label: "forecasting", sub: "Prophet · LSTM" },
        { id: "s5", x: 634, y: 378, w: 136, h: 42, label: "alerts", sub: "Thresholds" },

        // Row 2 of real services/*
        { id: "s6", x: 50, y: 428, w: 136, h: 42, label: "rag_chatbot", sub: "pgvector RAG" },
        { id: "s7", x: 196, y: 428, w: 136, h: 42, label: "auto_trading", sub: "Paper Signals" },
        { id: "s8", x: 342, y: 428, w: 136, h: 42, label: "multimodal", sub: "Audio · Vision" },
        { id: "s9", x: 488, y: 428, w: 136, h: 42, label: "crypto_onchain", sub: "Whale · Gas" },
        { id: "s10", x: 634, y: 428, w: 136, h: 42, label: "alternative_data", sub: "SEC · Trends" },

        // Data cylinders
        { id: "pg", x: 98, y: 528, w: 186, h: 62, label: "PostgreSQL 16", sub: "pgvector · Alembic", cylinder: true },
        { id: "rd", x: 317, y: 528, w: 186, h: 62, label: "Redis 7 Cache", sub: "Quotes · TTL · Alerts", cylinder: true },
        { id: "ext", x: 536, y: 528, w: 186, h: 62, label: "External Feeds", sub: "yFinance · SEC · NSE", cylinder: true },
      ],
      edges: [
        // Clients -> Edge
        { d: "M 156 88 C 156 124, 310 120, 310 156" },
        { d: "M 324 88 C 324 122, 375 120, 375 156" },
        { d: "M 492 88 C 492 122, 445 120, 445 156" },
        { d: "M 662 88 C 662 124, 510 120, 510 156" },
        // Edge -> Gateway
        { d: "M 410 206 L 410 266" },
        // Gateway -> Microservices band
        { d: "M 320 314 C 320 340, 118 338, 118 376" },
        { d: "M 365 314 C 365 338, 264 338, 264 376" },
        { d: "M 410 314 L 410 376" },
        { d: "M 455 314 C 455 338, 556 338, 556 376" },
        { d: "M 500 314 C 500 340, 702 338, 702 376" },
        // Microservices -> Data cylinders
        { d: "M 191 482 L 191 526" },
        { d: "M 410 482 L 410 526" },
        { d: "M 629 482 L 629 526" },
      ],
    },
    workflow: {
      width: 720,
      height: 416,
      groups: [
        { label: "Bootstrap", x: 34, y: 20, w: 652, h: 100 },
        { label: "DB Migrations & Runner", x: 165, y: 152, w: 390, h: 100 },
        { label: "Local Endpoints", x: 34, y: 286, w: 652, h: 108 },
      ],
      nodes: [
        { id: "w1", x: 56, y: 48, w: 180, h: 52, label: "git clone", sub: "Indra-MarketMind" },
        { id: "w2", x: 270, y: 48, w: 180, h: 52, label: "Copy .env", sub: ".env.example → .env" },
        { id: "w3", x: 484, y: 48, w: 180, h: 52, label: "docker-compose up", sub: "PG 16 · Redis 7" },

        { id: "w4", x: 188, y: 180, w: 160, h: 52, label: "alembic upgrade", sub: "create_tables.py" },
        { id: "w5", x: 372, y: 180, w: 160, h: 52, label: "backend_runner.py", sub: "Boot 10 Services", accent: true },

        { id: "w6", x: 56, y: 318, w: 180, h: 54, label: "Next.js Terminal", sub: "localhost:3000" },
        { id: "w7", x: 270, y: 318, w: 180, h: 54, label: "FastAPI Swagger", sub: "localhost:8000/docs" },
        { id: "w8", x: 484, y: 318, w: 180, h: 54, label: "Streamlit Lab", sub: "localhost:8501" },
      ],
      edges: [
        { d: "M 236 74 L 268 74" },
        { d: "M 450 74 L 482 74" },
        { d: "M 574 100 C 574 134, 268 130, 268 178" },
        { d: "M 348 206 L 370 206" },
        { d: "M 390 232 C 390 266, 146 264, 146 316" },
        { d: "M 452 232 C 452 266, 360 264, 360 316" },
        { d: "M 510 232 C 510 266, 574 264, 574 316" },
      ],
    },
    deployment: {
      width: 760,
      height: 410,
      groups: [
        { label: "Source & CI", x: 34, y: 20, w: 692, h: 98 },
        { label: "Production Targets", x: 34, y: 158, w: 692, h: 228 },
      ],
      nodes: [
        { id: "d1", x: 56, y: 48, w: 192, h: 50, label: "GitHub Push (main)", sub: "Actions CI Trigger" },
        { id: "d2", x: 284, y: 48, w: 192, h: 50, label: "Docker Build", sub: "11 Service Dockerfiles", accent: true },
        { id: "d3", x: 512, y: 48, w: 192, h: 50, label: "K8s Manifests", sub: "configmap · ingress · hpa" },

        { id: "d4", x: 56, y: 196, w: 202, h: 72, label: "Vercel Edge", sub: "frontend/ Next.js 16" },
        { id: "d5", x: 279, y: 196, w: 202, h: 72, label: "K8s Cluster", sub: "ns: marketmind · HPA 2–10", accent: true },
        { id: "d6", x: 502, y: 196, w: 202, h: 72, label: "Android APK", sub: ".github/workflows APK" },

        { id: "d7", x: 140, y: 300, w: 215, h: 62, label: "PostgreSQL 16", sub: "pgvector · Persistent Vol", cylinder: true },
        { id: "d8", x: 405, y: 300, w: 215, h: 62, label: "Redis 7 Cache", sub: "In-Cluster Low Latency", cylinder: true },
      ],
      edges: [
        { d: "M 248 73 L 282 73" },
        { d: "M 476 73 L 510 73" },
        { d: "M 152 98 L 152 194" },
        { d: "M 380 98 L 380 194" },
        { d: "M 608 98 L 608 194" },
        { d: "M 335 268 C 335 288, 247 282, 247 298" },
        { d: "M 425 268 C 425 288, 512 282, 512 298" },
      ],
    },
    db: {
      width: 760,
      height: 454,
      groups: [
        { label: "Redis 7 In-Memory Layer", x: 88, y: 18, w: 584, h: 86 },
        { label: "PostgreSQL 16 + pgvector (Alembic)", x: 34, y: 136, w: 692, h: 298 },
      ],
      nodes: [
        { id: "r1", x: 112, y: 44, w: 160, h: 42, label: "Quote TTL Cache" },
        { id: "r2", x: 300, y: 44, w: 160, h: 42, label: "Rate Limit Buckets" },
        { id: "r3", x: 488, y: 44, w: 160, h: 42, label: "Alert Pub/Sub" },

        { id: "t1", x: 58, y: 170, w: 204, h: 64, label: "stocks", sub: "ticker PK · exchange · sector" },
        { id: "t2", x: 278, y: 170, w: 204, h: 64, label: "articles", sub: "external_id · SHA256 hash" },
        { id: "t3", x: 498, y: 170, w: 204, h: 64, label: "embeddings (pgvector)", sub: "chunk_vec · article_id FK" },

        { id: "t4", x: 170, y: 268, w: 420, h: 60, label: "sentiment_scores", sub: "FinBERT · RoBERTa · VADER · Ensemble Score", accent: true },

        { id: "t5", x: 88, y: 356, w: 266, h: 58, label: "watchlists", sub: "user_id · ticker FK · alert_threshold" },
        { id: "t6", x: 406, y: 356, w: 266, h: 58, label: "signal_events", sub: "event_id UUID · JSONB · timestamp" },
      ],
      edges: [
        { d: "M 192 86 C 192 128, 160 128, 160 168" },
        { d: "M 380 86 L 380 168" },
        { d: "M 568 86 C 568 128, 600 128, 600 168" },
        { d: "M 160 234 C 160 254, 270 248, 270 266" },
        { d: "M 380 234 L 380 266" },
        { d: "M 600 234 C 600 254, 490 248, 490 266" },
        { d: "M 285 328 C 285 344, 221 340, 221 354" },
        { d: "M 475 328 C 475 344, 539 340, 539 354" },
      ],
    },
  },

  /* ========================================================================
   * 2. PRAGO MEDICAL APP — 3-Portal Healthcare Monorepo & Strangler-Fig
   *    Verified from prior repo inspection: apps/*, services/api-gateway,
   *    docker-compose.yml (prago_mysql, prago_redis, prago_net), schema.sql
   * ======================================================================== */
  "Prago-Medical-App": {
    architecture: {
      width: 800,
      height: 552,
      groups: [
        { label: "3 React 19 Role Portals", x: 64, y: 18, w: 672, h: 90 },
        { label: "API Gateway", x: 224, y: 138, w: 352, h: 84 },
        { label: "Strangler-Fig Microservices", x: 30, y: 254, w: 740, h: 112 },
        { label: "ACID Store, Cache & External AI", x: 58, y: 400, w: 684, h: 132 },
      ],
      nodes: [
        { id: "p1", x: 88, y: 44, w: 192, h: 48, label: "Customer App (:5173)", sub: "Patients · Bookings · Rx" },
        { id: "p2", x: 304, y: 44, w: 192, h: 48, label: "Partner Portal (:5176)", sub: "Doctors · Labs · Pharmacy" },
        { id: "p3", x: 520, y: 44, w: 192, h: 48, label: "Admin Platform (:5175)", sub: "KYC · Ops · Analytics" },

        {
          id: "gw",
          x: 248,
          y: 160,
          w: 304,
          h: 48,
          label: "@prago/api-gateway (:4000)",
          sub: "Express Proxy · JWT RBAC · CORS",
          accent: true,
        },

        { id: "ms1", x: 48, y: 282, w: 166, h: 62, label: "Identity (:4001)", sub: "OTP · JWT · Sessions" },
        { id: "ms2", x: 228, y: 282, w: 166, h: 62, label: "Clinical (:4002)", sub: "Consults · Rx · Reports" },
        { id: "ms3", x: 408, y: 282, w: 166, h: 62, label: "Partner (:4003)", sub: "Labs · Pharmacy · KYC" },
        { id: "ms4", x: 588, y: 282, w: 164, h: 62, label: "Core AI (:5006)", sub: "Triage · Pay · SOS", accent: true },

        { id: "db", x: 84, y: 432, w: 196, h: 68, label: "MySQL 8.0", sub: "prago_db (ACID)", cylinder: true },
        { id: "rd", x: 302, y: 432, w: 196, h: 68, label: "Redis 7 + Auth", sub: "OTP Cache · Supabase", cylinder: true },
        { id: "ai", x: 520, y: 432, w: 196, h: 68, label: "AI & Payments", sub: "Groq · Gemini · Razorpay", cylinder: true },
      ],
      edges: [
        { d: "M 184 92 C 184 128, 330 124, 330 158" },
        { d: "M 400 92 L 400 158" },
        { d: "M 616 92 C 616 128, 470 124, 470 158" },
        { d: "M 300 208 C 300 242, 131 238, 131 280" },
        { d: "M 365 208 C 365 240, 311 238, 311 280" },
        { d: "M 435 208 C 435 240, 491 238, 491 280" },
        { d: "M 500 208 C 500 242, 670 238, 670 280" },
        { d: "M 131 344 C 131 386, 182 384, 182 430" },
        { d: "M 311 344 C 311 386, 182 384, 182 430" },
        { d: "M 491 344 C 491 386, 400 384, 400 430" },
        { d: "M 670 344 C 670 386, 618 384, 618 430" },
      ],
    },
    workflow: {
      width: 720,
      height: 396,
      groups: [
        { label: "npm Workspaces Monorepo", x: 34, y: 20, w: 652, h: 100 },
        { label: "concurrently Dev Orchestrator (8 Processes)", x: 34, y: 156, w: 652, h: 218 },
      ],
      nodes: [
        { id: "w1", x: 56, y: 48, w: 184, h: 52, label: "npm install", sub: "Root Workspaces" },
        { id: "w2", x: 268, y: 48, w: 184, h: 52, label: "Service .env", sub: "DB · Groq · Razorpay" },
        { id: "w3", x: 480, y: 48, w: 184, h: 52, label: "npm run dev", sub: "Boot 8 Processes", accent: true },

        { id: "p1", x: 58, y: 192, w: 142, h: 56, label: "Customer", sub: ":5173" },
        { id: "p2", x: 214, y: 192, w: 142, h: 56, label: "Admin", sub: ":5175" },
        { id: "p3", x: 370, y: 192, w: 142, h: 56, label: "Partner", sub: ":5176" },
        { id: "p4", x: 526, y: 192, w: 136, h: 56, label: "Gateway", sub: ":4000", accent: true },

        { id: "b1", x: 104, y: 288, w: 236, h: 58, label: "Domain Services", sub: ":4001 · :4002 · :4003 · :5006" },
        { id: "b2", x: 380, y: 288, w: 236, h: 58, label: "MySQL + Redis", sub: "prago_mysql · prago_redis" },
      ],
      edges: [
        { d: "M 240 74 L 266 74" },
        { d: "M 452 74 L 478 74" },
        { d: "M 572 100 C 572 140, 594 136, 594 190" },
        { d: "M 129 248 C 129 268, 200 264, 200 286" },
        { d: "M 285 248 C 285 268, 222 264, 222 286" },
        { d: "M 441 248 C 441 268, 250 264, 250 286" },
        { d: "M 594 248 C 594 268, 498 264, 498 286" },
        { d: "M 340 317 L 378 317" },
      ],
    },
    deployment: {
      width: 740,
      height: 400,
      groups: [
        { label: "Build & Verify", x: 34, y: 20, w: 672, h: 98 },
        { label: "Docker Bridge Network (prago_net) & Edge", x: 34, y: 158, w: 672, h: 218 },
      ],
      nodes: [
        { id: "d1", x: 56, y: 48, w: 190, h: 50, label: "Workspace Lint", sub: "apps/* & services/*" },
        { id: "d2", x: 275, y: 48, w: 190, h: 50, label: "npm run build", sub: "Vite Prod Bundles" },
        { id: "d3", x: 494, y: 48, w: 190, h: 50, label: "docker-compose up", sub: "Healthchecks Active", accent: true },

        { id: "v1", x: 64, y: 194, w: 216, h: 66, label: "Vercel Edge Portals", sub: "prago-medical.vercel.app", accent: true },
        { id: "v2", x: 308, y: 194, w: 174, h: 66, label: "prago_mysql", sub: "127.0.0.1:3306", cylinder: true },
        { id: "v3", x: 504, y: 194, w: 174, h: 66, label: "prago_redis", sub: "--requirepass :6379", cylinder: true },

        { id: "v4", x: 186, y: 292, w: 368, h: 58, label: "Managed Cloud Integrations", sub: "Supabase Auth · Groq Llama 3 · Gemini Vision · Razorpay" },
      ],
      edges: [
        { d: "M 246 73 L 273 73" },
        { d: "M 465 73 L 492 73" },
        { d: "M 172 98 L 172 192" },
        { d: "M 548 98 C 548 140, 395 138, 395 192" },
        { d: "M 616 98 C 616 140, 591 138, 591 192" },
        { d: "M 172 260 C 172 280, 290 276, 290 290" },
        { d: "M 395 260 L 395 290" },
      ],
    },
    db: {
      width: 760,
      height: 454,
      groups: [
        { label: "Supabase Auth & Redis 7 Cache", x: 88, y: 18, w: 584, h: 86 },
        { label: "MySQL 8.0 Relational Schema (prago_db · schema.sql + phase2)", x: 34, y: 136, w: 692, h: 298 },
      ],
      nodes: [
        { id: "r1", x: 112, y: 44, w: 160, h: 42, label: "Supabase Auth" },
        { id: "r2", x: 300, y: 44, w: 160, h: 42, label: "OTP Rate Limits" },
        { id: "r3", x: 488, y: 44, w: 160, h: 42, label: "Session Cache" },

        { id: "t1", x: 76, y: 170, w: 280, h: 64, label: "users → patients", sub: "email UNIQUE · role ENUM · profile" },
        { id: "t2", x: 404, y: 170, w: 280, h: 64, label: "doctor_profiles", sub: "license · specialty · fee · KYC" },

        { id: "t3", x: 190, y: 268, w: 380, h: 60, label: "consultations", sub: "chat / audio / video · status · payment_id", accent: true },

        { id: "t4", x: 76, y: 356, w: 280, h: 58, label: "ai_consultations → responses", sub: "symptoms · risk_level ENUM" },
        { id: "t5", x: 404, y: 356, w: 280, h: 58, label: "prescriptions · reports · msgs", sub: "medical_reports · consultation_fk" },
      ],
      edges: [
        { d: "M 192 86 C 192 128, 216 128, 216 168" },
        { d: "M 568 86 C 568 128, 544 128, 544 168" },
        { d: "M 216 234 C 216 254, 300 248, 300 266" },
        { d: "M 544 234 C 544 254, 460 248, 460 266" },
        { d: "M 300 328 C 300 344, 216 340, 216 354" },
        { d: "M 460 328 C 460 344, 544 340, 544 354" },
      ],
    },
  },

  /* ========================================================================
   * 3. VELOCITY X — Client-Side 60–120 FPS WebGL 2.0 Game Engine Loop
   *    Verified directly from: Architecture.md + src/game/*.ts (ZERO backend!)
   * ======================================================================== */
  "VELOCITY-X": {
    architecture: {
      width: 800,
      height: 560,
      groups: [
        { label: "UI & Input Layer (No Backend Server)", x: 40, y: 18, w: 720, h: 88 },
        { label: "Three.js WebGL 2.0 Engine Core (src/game/Engine.ts · 60–120 FPS)", x: 40, y: 138, w: 720, h: 212 },
        { label: "Real-Time Feedback Engines", x: 40, y: 380, w: 720, h: 82 },
        { label: "100% Offline PWA Storage & Caching", x: 40, y: 484, w: 720, h: 60 },
      ],
      nodes: [
        // Top side-by-side DOM HUD + Dual-Thumb / Gyro
        { id: "hud", x: 64, y: 42, w: 320, h: 48, label: "React 18 DOM HUD", sub: "Speedometer · Mirror · Garage · 20 Hz" },
        { id: "inp", x: 416, y: 42, w: 320, h: 48, label: "Dual-Thumb & Gyro Input", sub: "MobileControls · TiltManager · NOS" },

        // 2x2 coupled simulation grid inside Engine Core
        { id: "pc", x: 70, y: 168, w: 204, h: 56, label: "PlayerCar.ts", sub: "PBR Chassis · Steering", accent: true },
        { id: "cm", x: 298, y: 168, w: 204, h: 56, label: "CameraManager.ts", sub: "Chase Cam · FOV 68°–92°" },
        { id: "rm", x: 526, y: 168, w: 204, h: 56, label: "RoadManager.ts", sub: "4-Lane Infinite Deck" },

        { id: "tm", x: 70, y: 266, w: 204, h: 56, label: "TrafficManager.ts", sub: "14-Vehicle Object Pool" },
        { id: "pl", x: 298, y: 266, w: 204, h: 56, label: "PoliceChase.ts", sub: "Interceptor AI · PIT Ram", accent: true },
        { id: "ps", x: 526, y: 266, w: 204, h: 56, label: "ParticleSystem.ts", sub: "Nitro Jets · Sparks · Rain" },

        // Dual real-time output feedback
        { id: "au", x: 64, y: 404, w: 320, h: 44, label: "Web Audio API Synth (0 MB)", sub: "RPM Sawtooth · Turbo · Dual-LFO Siren" },
        { id: "hp", x: 416, y: 404, w: 320, h: 44, label: "HTML5 Vibration Haptics", sub: "Near-Miss · Nitro · Crash Patterns" },

        // Unified Offline PWA bottom strip
        { id: "pwa", x: 64, y: 498, w: 672, h: 36, label: "public/sw.js (Cache-First)  ·  manifest.json  ·  Storage.ts (localStorage)", accent: true },
      ],
      edges: [
        // HUD <-> Engine, Input -> PlayerCar
        { d: "M 172 90 L 172 166", bidirectional: true },
        { d: "M 576 90 C 576 128, 224 126, 224 166" },
        // Internal simulation links (matches Architecture.md directly!)
        { d: "M 274 196 L 296 196" },
        { d: "M 172 224 L 172 264" },
        { d: "M 274 294 L 296 294" },
        { d: "M 400 264 L 400 226" },
        { d: "M 628 224 L 628 264" },
        // Simulation -> Audio & Haptics
        { d: "M 224 322 L 224 402" },
        { d: "M 576 322 L 576 402" },
        // Audio/Haptics -> Offline PWA
        { d: "M 224 448 L 224 496" },
        { d: "M 576 448 L 576 496" },
      ],
    },
    workflow: {
      width: 720,
      height: 360,
      groups: [
        { label: "Vite 5 Dev Loop", x: 34, y: 20, w: 652, h: 98 },
        { label: "Multi-Device Playtest", x: 34, y: 158, w: 652, h: 178 },
      ],
      nodes: [
        { id: "w1", x: 56, y: 48, w: 184, h: 50, label: "git clone", sub: "VELOCITY-X" },
        { id: "w2", x: 268, y: 48, w: 184, h: 50, label: "npm install", sub: "Three.js · Vite · TS" },
        { id: "w3", x: 480, y: 48, w: 184, h: 50, label: "npm run dev --host", sub: "Hot Module Reload", accent: true },

        { id: "t1", x: 56, y: 196, w: 190, h: 108, label: "Desktop Browser", sub: "localhost:3000\nKeyboard & Frame Profile" },
        { id: "t2", x: 265, y: 196, w: 190, h: 108, label: "Mobile LAN WiFi", sub: "Touch Pedals · Gyro\n60–120 FPS Envelope" },
        { id: "t3", x: 474, y: 196, w: 190, h: 108, label: "Offline PWA Test", sub: "sw.js Pre-Cache\nAirplane Mode Check" },
      ],
      edges: [
        { d: "M 240 73 L 266 73" },
        { d: "M 452 73 L 478 73" },
        { d: "M 572 98 C 572 140, 151 136, 151 194" },
        { d: "M 572 98 C 572 140, 360 136, 360 194" },
        { d: "M 572 98 L 572 194" },
      ],
    },
    deployment: {
      width: 760,
      height: 368,
      groups: [
        { label: "Build Pipeline (.github/workflows)", x: 34, y: 20, w: 692, h: 98 },
        { label: "3 Native & Web Shipping Targets", x: 34, y: 158, w: 692, h: 186 },
      ],
      nodes: [
        { id: "d1", x: 56, y: 48, w: 192, h: 50, label: "GitHub Push (main)", sub: "v1.3.5 Release" },
        { id: "d2", x: 284, y: 48, w: 192, h: 50, label: "tsc && vite build", sub: "Static dist/ (~600 KB)", accent: true },
        { id: "d3", x: 512, y: 48, w: 192, h: 50, label: "Asset Bundling", sub: "Draco · Models · Fonts" },

        { id: "o1", x: 56, y: 198, w: 202, h: 112, label: "Web PWA", sub: "GitHub Pages / Netlify\n100% Offline Play", accent: true },
        { id: "o2", x: 279, y: 198, w: 202, h: 112, label: "Android & iOS", sub: "Capacitor 8.5\nNative APK Build" },
        { id: "o3", x: 502, y: 198, w: 202, h: 112, label: "Windows Desktop", sub: "Electron 44\nelectron-builder.json" },
      ],
      edges: [
        { d: "M 248 73 L 282 73" },
        { d: "M 476 73 L 510 73" },
        { d: "M 157 98 L 157 196" },
        { d: "M 380 98 L 380 196" },
        { d: "M 603 98 L 603 196" },
      ],
    },
    db: {
      width: 760,
      height: 360,
      groups: [
        { label: "CacheStorage (public/sw.js)", x: 34, y: 20, w: 692, h: 92 },
        { label: "Zero-GC Runtime Memory & Client Persistence (No SQL DB)", x: 34, y: 146, w: 692, h: 192 },
      ],
      nodes: [
        { id: "s1", x: 58, y: 46, w: 198, h: 48, label: "public/draco/", sub: "Mesh Decoders" },
        { id: "s2", x: 281, y: 46, w: 198, h: 48, label: "public/models/", sub: "GLB Cars & PBR Maps" },
        { id: "s3", x: 504, y: 46, w: 198, h: 48, label: "public/version.json", sub: "OTA Update Check" },

        { id: "m1", x: 58, y: 184, w: 292, h: 122, label: "Zero-GC Object Pools", sub: "14 Traffic Vehicles · Particles · Rain · AABBs", accent: true },
        { id: "m2", x: 378, y: 184, w: 158, h: 122, label: "Storage.ts", sub: "Coins · High Score · Cars" },
        { id: "m3", x: 554, y: 184, w: 148, h: 122, label: "User Prefs", sub: "Gyro · Audio · Quality" },
      ],
      edges: [
        { d: "M 157 94 C 157 136, 204 134, 204 182" },
        { d: "M 380 94 C 380 136, 260 134, 260 182" },
        { d: "M 603 94 C 603 136, 457 134, 457 182" },
        { d: "M 350 245 L 376 245" },
        { d: "M 536 245 L 552 245" },
      ],
    },
  },

  /* ========================================================================
   * 4. PROMPTLY-AI — Local Python Stable Diffusion Inference Pipeline
   *    Verified directly from: launch.py, webui.py, modules/*, extensions-builtin/
   * ======================================================================== */
  "Promptly-AI": {
    architecture: {
      width: 800,
      height: 552,
      groups: [
        { label: "Interface & Execution Queue", x: 64, y: 18, w: 672, h: 86 },
        { label: "Prompt & Model Conditioning", x: 40, y: 136, w: 720, h: 88 },
        { label: "Diffusion Processing Pipeline (modules/)", x: 40, y: 256, w: 720, h: 90 },
        { label: "Post-Processing & Enhancement", x: 40, y: 378, w: 720, h: 84 },
        { label: "Local Disk Storage (Zero Cloud DB)", x: 112, y: 484, w: 576, h: 56 },
      ],
      nodes: [
        { id: "ui", x: 88, y: 42, w: 288, h: 46, label: "Gradio Web UI (:7860)", sub: "ui.py · extensions-builtin/" },
        { id: "q", x: 424, y: 42, w: 288, h: 46, label: "call_queue.py + fifo_lock", sub: "Job Queue · shared_state.py", accent: true },

        { id: "p1", x: 60, y: 162, w: 214, h: 46, label: "prompt_parser.py", sub: "Weights · Emphasis · Styles" },
        { id: "p2", x: 293, y: 162, w: 214, h: 46, label: "sd_models.py + Lora", sub: "Checkpoints · Embeddings" },
        { id: "p3", x: 526, y: 162, w: 214, h: 46, label: "sd_hijack_clip.py", sub: "CLIP / OpenCLIP Conditioning" },

        { id: "d1", x: 60, y: 282, w: 214, h: 48, label: "txt2img.py", sub: "Latent Noise → Image", accent: true },
        { id: "d2", x: 293, y: 282, w: 214, h: 48, label: "img2img.py", sub: "VAE Encode → Denoise" },
        { id: "d3", x: 526, y: 282, w: 214, h: 48, label: "masking.py", sub: "Inpaint · Soft Inpainting" },

        { id: "e1", x: 60, y: 402, w: 214, h: 46, label: "sd_samplers_kdiffusion", sub: "CFG · Schedulers · LCM" },
        { id: "e2", x: 293, y: 402, w: 214, h: 46, label: "Upscalers (extras.py)", sub: "RealESRGAN · SwinIR · LDSR" },
        { id: "e3", x: 526, y: 402, w: 214, h: 46, label: "face_restoration.py", sub: "GFPGAN · CodeFormer" },

        { id: "st1", x: 136, y: 496, w: 252, h: 34, label: "models/ (.ckpt · .safetensors · LoRA)" },
        { id: "st2", x: 412, y: 496, w: 252, h: 34, label: "outputs/ (PNG + infotext_utils)", accent: true },
      ],
      edges: [
        { d: "M 376 65 L 422 65" },
        { d: "M 568 88 C 568 122, 167 120, 167 160" },
        { d: "M 568 88 C 568 122, 400 120, 400 160" },
        { d: "M 568 88 C 568 122, 633 120, 633 160" },
        { d: "M 167 208 L 167 280" },
        { d: "M 400 208 L 400 280" },
        { d: "M 633 208 L 633 280" },
        { d: "M 167 330 L 167 400" },
        { d: "M 400 330 C 400 360, 167 355, 167 400" },
        { d: "M 633 330 C 633 360, 400 355, 400 400" },
        { d: "M 274 425 L 291 425" },
        { d: "M 507 425 L 524 425" },
        { d: "M 167 448 C 167 472, 262 470, 262 494" },
        { d: "M 633 448 C 633 472, 538 470, 538 494" },
      ],
    },
    workflow: {
      width: 760,
      height: 224,
      groups: [
        { label: "One-Click Local Bootstrap (Linear Pipeline)", x: 26, y: 24, w: 708, h: 172 },
      ],
      nodes: [
        { id: "w1", x: 48, y: 74, w: 146, h: 78, label: "webui.bat / .sh", sub: "Clone & Launch\nWindows / Linux" },
        { id: "w2", x: 222, y: 74, w: 146, h: 78, label: "launch_utils.py", sub: "Auto venv +\nPyTorch Install" },
        { id: "w3", x: 396, y: 74, w: 146, h: 78, label: "initialize.py", sub: "Load Checkpoint,\nCLIP & Extensions", accent: true },
        { id: "w4", x: 570, y: 74, w: 142, h: 78, label: "webui.py", sub: "Gradio Ready\n127.0.0.1:7860" },
      ],
      edges: [
        { d: "M 194 113 L 220 113" },
        { d: "M 368 113 L 394 113" },
        { d: "M 542 113 L 568 113" },
      ],
    },
    deployment: {
      width: 760,
      height: 368,
      groups: [
        { label: "Host Environment", x: 205, y: 20, w: 350, h: 86 },
        { label: "Auto Hardware Dispatch (modules/devices.py)", x: 34, y: 142, w: 692, h: 108 },
        { label: "Local Serving Modes", x: 114, y: 280, w: 532, h: 70 },
      ],
      nodes: [
        { id: "h1", x: 230, y: 46, w: 300, h: 46, label: "Python 3.10+ · Git · launch.py", sub: "Cross-Platform Self-Hosted (MIT)" },

        { id: "g1", x: 56, y: 170, w: 202, h: 62, label: "NVIDIA CUDA GPU", sub: "fp16 · xFormers · High Speed", accent: true },
        { id: "g2", x: 279, y: 170, w: 202, h: 62, label: "Intel XPU / NPU", sub: "xpu_specific · npu_specific" },
        { id: "g3", x: 502, y: 170, w: 202, h: 62, label: "CPU / --lowvram", sub: "lowvram.py Fallback Mode" },

        { id: "s1", x: 140, y: 298, w: 224, h: 38, label: "Gradio UI (127.0.0.1:7860)" },
        { id: "s2", x: 396, y: 298, w: 224, h: 38, label: "modules/api/ (--api REST)" },
      ],
      edges: [
        { d: "M 300 92 C 300 128, 157 124, 157 168" },
        { d: "M 380 92 L 380 168" },
        { d: "M 460 92 C 460 128, 603 124, 603 168" },
        { d: "M 157 232 C 157 268, 252 264, 252 296" },
        { d: "M 380 232 C 380 268, 252 264, 252 296" },
        { d: "M 603 232 C 603 268, 508 264, 508 296" },
      ],
    },
    db: {
      width: 760,
      height: 360,
      groups: [
        { label: "models/ Directory (Local Weights)", x: 34, y: 20, w: 692, h: 92 },
        { label: "outputs/ & Reproducibility Schema (No External DB)", x: 34, y: 146, w: 692, h: 192 },
      ],
      nodes: [
        { id: "m1", x: 58, y: 46, w: 198, h: 48, label: "Stable-diffusion/", sub: ".ckpt · .safetensors" },
        { id: "m2", x: 281, y: 46, w: 198, h: 48, label: "Lora/ & embeddings/", sub: "Style & TI Weights" },
        { id: "m3", x: 504, y: 46, w: 198, h: 48, label: "VAE/ & Upscalers/", sub: "RealESRGAN · GFPGAN" },

        { id: "o1", x: 58, y: 184, w: 292, h: 122, label: "PNG Info Metadata", sub: "Prompt · Neg Prompt · Seed · Steps · CFG · Hash", accent: true },
        { id: "o2", x: 378, y: 184, w: 158, h: 122, label: "configs/*.yaml", sub: "SD v1 · SDXL · SD3" },
        { id: "o3", x: 554, y: 184, w: 148, h: 122, label: "config & styles", sub: "ui-config · styles.csv" },
      ],
      edges: [
        { d: "M 157 94 C 157 136, 204 134, 204 182" },
        { d: "M 380 94 C 380 136, 260 134, 260 182" },
        { d: "M 603 94 C 603 136, 457 134, 457 182" },
        { d: "M 350 245 L 376 245" },
        { d: "M 536 245 L 552 245" },
      ],
    },
  },
};

const TABS: { id: DiagramTab; label: string }[] = [
  { id: "architecture", label: "Architecture" },
  { id: "workflow", label: "Workflow" },
  { id: "deployment", label: "Deployment" },
  { id: "db", label: "DB Schema" },
];

export function ProjectSystemDiagrams({ slug }: { slug: string }) {
  const [activeTab, setActiveTab] = useState<DiagramTab>("architecture");
  const projectSet = DIAGRAMS[slug];
  if (!projectSet) return null;

  const spec = projectSet[activeTab];

  return (
    <div className="space-y-4">
      {/* Minimal Responsive Pill Tabs — Clean 2x2 Grid on Phone, Inline Row on Tablet & Desktop */}
      <div
        role="tablist"
        aria-label="System diagram views"
        className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-2.5"
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-center text-xs font-medium transition-all duration-200 sm:min-h-[38px] sm:text-sm ${
                isActive
                  ? "border-[#C49A6C] bg-[#C49A6C]/12 text-[#FAF7F2]"
                  : "border-white/15 bg-transparent text-[#A6A098] hover:border-white/30 hover:text-[#EFEAE2]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Full Scaled SVG Blueprint on ALL Devices (Phone, Tablet, Laptop & Desktop — Zero Overflow) */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D0C0B] p-2.5 sm:p-5 md:p-6 lg:p-8">
        <svg
          key={`${slug}-${activeTab}`}
          viewBox={`0 0 ${spec.width} ${spec.height}`}
          className="mx-auto block h-auto w-full"
          style={{ maxWidth: spec.width }}
          role="img"
          aria-label={`${slug} ${activeTab} diagram`}
        >
          <defs>
            <marker
              id="diagram-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(210,174,133,0.78)" />
            </marker>
          </defs>

          {/* Grouped Layer Container Frames */}
          {spec.groups.map((g) => (
            <rect
              key={`frame-${g.label}`}
              x={g.x}
              y={g.y}
              width={g.w}
              height={g.h}
              rx={12}
              fill="#13110F"
              stroke="rgba(255,245,232,0.12)"
              strokeWidth="1"
            />
          ))}

          {/* Smooth Curved Flow Connectors */}
          {spec.edges.map((edge, idx) => (
            <path
              key={`${idx}-${edge.d}`}
              d={edge.d}
              fill="none"
              stroke="rgba(210,174,133,0.52)"
              strokeWidth="1.35"
              markerStart={edge.bidirectional ? "url(#diagram-arrow)" : undefined}
              markerEnd="url(#diagram-arrow)"
            />
          ))}

          {/* Group Pill Labels Rendered Above Edges So Lines Never Cut Through Text */}
          {spec.groups.map((g) => {
            const labelW = Math.min(g.w - 24, Math.max(82, g.label.length * 6.5 + 22));
            return (
              <g key={`pill-${g.label}`}>
                <rect
                  x={g.x + 14}
                  y={g.y - 9}
                  width={labelW}
                  height={18}
                  rx={9}
                  fill="#1C1915"
                  stroke="rgba(210,174,133,0.32)"
                  strokeWidth="1"
                />
                <text
                  x={g.x + 14 + labelW / 2}
                  y={g.y + 3.5}
                  textAnchor="middle"
                  fill="#DFBE97"
                  fontSize="10.2"
                  fontWeight="600"
                  letterSpacing="0.015em"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {g.label}
                </text>
              </g>
            );
          })}

          {/* Nodes & Cylinders */}
          {spec.nodes.map((n) => {
            const cx = n.x + n.w / 2;
            const cy = n.y + n.h / 2;
            const subLines = n.sub ? n.sub.split("\n") : [];

            if (n.cylinder) {
              return (
                <g key={n.id}>
                  <path
                    d={`M ${n.x} ${n.y + 10} A ${n.w / 2} 9 0 0 1 ${n.x + n.w} ${n.y + 10} L ${n.x + n.w} ${n.y + n.h - 9} A ${n.w / 2} 9 0 0 1 ${n.x} ${n.y + n.h - 9} Z`}
                    fill="#1A1815"
                    stroke="rgba(255,245,232,0.24)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx={cx}
                    cy={n.y + 10}
                    rx={n.w / 2}
                    ry={9}
                    fill="#221F1B"
                    stroke="rgba(255,245,232,0.28)"
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={n.y + (subLines.length ? 36 : 42)}
                    textAnchor="middle"
                    fill="#FAF7F2"
                    fontSize="12.5"
                    fontWeight="600"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {n.label}
                  </text>
                  {subLines.map((line, i) => (
                    <text
                      key={i}
                      x={cx}
                      y={n.y + 52 + i * 13}
                      textAnchor="middle"
                      fill="#BEB6AC"
                      fontSize="10.2"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            }

            const totalTextH = subLines.length ? 16 + subLines.length * 14 : 0;
            const labelY = subLines.length
              ? cy - totalTextH / 2 + 12
              : cy + 4.2;

            return (
              <g key={n.id}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={8}
                  fill={n.accent ? "#1E1A15" : "#1A1815"}
                  stroke={n.accent ? "rgba(210,174,133,0.42)" : "rgba(255,245,232,0.22)"}
                  strokeWidth="1"
                />
                <text
                  x={cx}
                  y={labelY}
                  textAnchor="middle"
                  fill={n.accent ? "#F4DEC1" : "#FAF7F2"}
                  fontSize="12"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {n.label}
                </text>
                {subLines.map((line, i) => (
                  <text
                    key={i}
                    x={cx}
                    y={labelY + 15 + i * 13.5}
                    textAnchor="middle"
                    fill="#BEB6AC"
                    fontSize="10"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {line}
                  </text>
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

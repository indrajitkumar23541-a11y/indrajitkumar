"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";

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
  "Indra-MarketMind": {
    architecture: {
      width: 780,
      height: 556,
      groups: [
        { label: "Clients", x: 145, y: 18, w: 490, h: 96 },
        { label: "Edge & Auth", x: 205, y: 152, w: 370, h: 96 },
        { label: "Core Services", x: 40, y: 286, w: 700, h: 108 },
        { label: "Data Layer", x: 75, y: 432, w: 630, h: 106 },
      ],
      nodes: [
        { id: "web", x: 168, y: 48, w: 136, h: 48, label: "Browser" },
        { id: "mob", x: 322, y: 48, w: 136, h: 48, label: "Mobile APK" },
        { id: "st", x: 476, y: 48, w: 136, h: 48, label: "Quant Lab" },

        {
          id: "edge",
          x: 245,
          y: 182,
          w: 290,
          h: 48,
          label: "Vercel Edge + Clerk",
          sub: "CSP · Rate Limits · Auth",
        },

        {
          id: "fe",
          x: 68,
          y: 318,
          w: 196,
          h: 58,
          label: "Frontend",
          sub: "Next.js 16 · 16 Routes",
        },
        {
          id: "gw",
          x: 292,
          y: 318,
          w: 196,
          h: 58,
          label: "API Gateway",
          sub: "FastAPI · 10 Microservices",
        },
        {
          id: "ai",
          x: 516,
          y: 318,
          w: 196,
          h: 58,
          label: "AI & Quant Engine",
          sub: "5-NLP · Prophet · LSTM",
        },

        {
          id: "pg",
          x: 104,
          y: 458,
          w: 174,
          h: 64,
          label: "PostgreSQL 16",
          sub: "pgvector · ORM",
          cylinder: true,
        },
        {
          id: "rd",
          x: 303,
          y: 458,
          w: 174,
          h: 64,
          label: "Redis 7 Cache",
          sub: "Quotes · TTL · Alerts",
          cylinder: true,
        },
        {
          id: "ext",
          x: 502,
          y: 458,
          w: 174,
          h: 64,
          label: "External APIs",
          sub: "Yahoo · SEC · NSE",
          cylinder: true,
        },
      ],
      edges: [
        // Clients -> Edge
        { d: "M 236 96 C 236 142, 330 138, 330 180" },
        { d: "M 390 96 L 390 180" },
        { d: "M 544 96 C 544 142, 450 138, 450 180" },
        // Edge -> Core Services
        { d: "M 310 230 C 310 274, 166 268, 166 316" },
        { d: "M 390 230 L 390 316" },
        { d: "M 470 230 C 470 274, 614 268, 614 316" },
        // Core Services -> Data Layer
        { d: "M 166 376 C 166 420, 191 416, 191 456" },
        { d: "M 390 376 L 390 456" },
        { d: "M 614 376 C 614 420, 589 416, 589 456" },
      ],
    },
    workflow: {
      width: 660,
      height: 492,
      groups: [
        { label: "Local Setup", x: 185, y: 18, w: 290, h: 334 },
        { label: "Running Apps", x: 45, y: 386, w: 570, h: 88 },
      ],
      nodes: [
        { id: "w1", x: 220, y: 52, w: 220, h: 48, label: "Clone Repo" },
        { id: "w2", x: 220, y: 124, w: 220, h: 48, label: "copy .env.example" },
        { id: "w3", x: 220, y: 196, w: 220, h: 48, label: "run.bat / launcher.py" },
        { id: "w4", x: 220, y: 268, w: 220, h: 52, label: "Boot Mesh & DBs", sub: "PG 16 · Redis · 10 Svcs" },
        {
          id: "w5",
          x: 72,
          y: 410,
          w: 158,
          h: 48,
          label: "Web Terminal",
          sub: "localhost:3000",
        },
        {
          id: "w6",
          x: 251,
          y: 410,
          w: 158,
          h: 48,
          label: "API Docs",
          sub: "localhost:8000",
        },
        {
          id: "w7",
          x: 430,
          y: 410,
          w: 158,
          h: 48,
          label: "Quant Lab",
          sub: "localhost:8501",
        },
      ],
      edges: [
        { d: "M 330 100 L 330 122" },
        { d: "M 330 172 L 330 194" },
        { d: "M 330 244 L 330 266" },
        { d: "M 275 320 C 275 366, 151 356, 151 408" },
        { d: "M 330 320 L 330 408" },
        { d: "M 385 320 C 385 366, 509 356, 509 408" },
      ],
    },
    deployment: {
      width: 680,
      height: 492,
      groups: [
        { label: "CI / CD Pipeline", x: 190, y: 18, w: 300, h: 334 },
        { label: "Live Targets", x: 40, y: 386, w: 600, h: 88 },
      ],
      nodes: [
        { id: "d1", x: 225, y: 52, w: 230, h: 48, label: "GitHub Push (main)" },
        { id: "d2", x: 225, y: 124, w: 230, h: 48, label: "Docker Build (11 Svcs)" },
        { id: "d3", x: 225, y: 196, w: 230, h: 48, label: "K8s + HPA Scaling" },
        { id: "d4", x: 225, y: 268, w: 230, h: 52, label: "Security & Edge Build", sub: "CSP · HSTS · Rate Limits" },
        {
          id: "d5",
          x: 68,
          y: 410,
          w: 168,
          h: 48,
          label: "Vercel Edge",
          sub: "Live Web UI",
        },
        {
          id: "d6",
          x: 256,
          y: 410,
          w: 168,
          h: 48,
          label: "K8s Cluster",
          sub: "ns: marketmind",
        },
        {
          id: "d7",
          x: 444,
          y: 410,
          w: 168,
          h: 48,
          label: "Android APK",
          sub: "build-apk.yml",
        },
      ],
      edges: [
        { d: "M 340 100 L 340 122" },
        { d: "M 340 172 L 340 194" },
        { d: "M 340 244 L 340 266" },
        { d: "M 280 320 C 280 366, 152 356, 152 408" },
        { d: "M 340 320 L 340 408" },
        { d: "M 400 320 C 400 366, 528 356, 528 408" },
      ],
    },
    db: {
      width: 720,
      height: 484,
      groups: [
        { label: "Redis Layer", x: 95, y: 18, w: 530, h: 90 },
        { label: "PostgreSQL 16 + pgvector", x: 45, y: 140, w: 630, h: 326 },
      ],
      nodes: [
        { id: "c1", x: 120, y: 48, w: 144, h: 44, label: "Quote TTL" },
        { id: "c2", x: 288, y: 48, w: 144, h: 44, label: "Rate Limits" },
        { id: "c3", x: 456, y: 48, w: 144, h: 44, label: "Alerts" },

        {
          id: "t1",
          x: 85,
          y: 176,
          w: 255,
          h: 62,
          label: "stocks",
          sub: "ticker PK · exchange · sector",
        },
        {
          id: "t2",
          x: 380,
          y: 176,
          w: 255,
          h: 62,
          label: "articles",
          sub: "external_id · SHA256 hash",
        },
        {
          id: "t3",
          x: 215,
          y: 276,
          w: 290,
          h: 62,
          label: "sentiment_scores",
          sub: "FinBERT · RoBERTa · Ensemble",
        },
        {
          id: "t4",
          x: 85,
          y: 376,
          w: 255,
          h: 62,
          label: "watchlists",
          sub: "user_id · thresholds",
        },
        {
          id: "t5",
          x: 380,
          y: 376,
          w: 255,
          h: 62,
          label: "signal_events",
          sub: "event_id UUID · JSONB",
        },
      ],
      edges: [
        { d: "M 192 92 C 192 134, 212 130, 212 174" },
        { d: "M 528 92 C 528 134, 507 130, 507 174" },
        { d: "M 212 238 C 212 262, 300 250, 300 274" },
        { d: "M 507 238 C 507 262, 420 250, 420 274" },
        { d: "M 300 338 C 300 362, 212 350, 212 374" },
        { d: "M 420 338 C 420 362, 507 350, 507 374" },
      ],
    },
  },

  "Prago-Medical-App": {
    architecture: {
      width: 780,
      height: 556,
      groups: [
        { label: "React 19 Portals", x: 115, y: 18, w: 550, h: 96 },
        { label: "Central Gateway", x: 205, y: 152, w: 370, h: 96 },
        { label: "Strangler Fig Backend", x: 40, y: 286, w: 700, h: 108 },
        { label: "Data & Cloud Layer", x: 75, y: 432, w: 630, h: 106 },
      ],
      nodes: [
        { id: "p1", x: 138, y: 48, w: 156, h: 48, label: "Customer :5173" },
        { id: "p2", x: 312, y: 48, w: 156, h: 48, label: "Partner :5176" },
        { id: "p3", x: 486, y: 48, w: 156, h: 48, label: "Admin :5175" },

        {
          id: "gw",
          x: 245,
          y: 182,
          w: 290,
          h: 48,
          label: "@prago/api-gateway",
          sub: "Express Proxy · Port :4000",
        },

        {
          id: "id",
          x: 68,
          y: 318,
          w: 196,
          h: 58,
          label: "Identity & Auth",
          sub: "OTP · JWT RBAC · :4001",
        },
        {
          id: "cl",
          x: 292,
          y: 318,
          w: 196,
          h: 58,
          label: "Clinical & Partner",
          sub: "Rx · Labs · KYC (:4002/3)",
        },
        {
          id: "co",
          x: 516,
          y: 318,
          w: 196,
          h: 58,
          label: "Core Engine",
          sub: "AI · Razorpay · SOS (:5006)",
        },

        {
          id: "db",
          x: 104,
          y: 458,
          w: 174,
          h: 64,
          label: "MySQL 8.0",
          sub: "prago_db (ACID)",
          cylinder: true,
        },
        {
          id: "rd",
          x: 303,
          y: 458,
          w: 174,
          h: 64,
          label: "Redis 7 & Auth",
          sub: "Cache · Supabase",
          cylinder: true,
        },
        {
          id: "ai",
          x: 502,
          y: 458,
          w: 174,
          h: 64,
          label: "External APIs",
          sub: "Groq · Gemini · Pay",
          cylinder: true,
        },
      ],
      edges: [
        { d: "M 216 96 C 216 142, 330 138, 330 180" },
        { d: "M 390 96 L 390 180" },
        { d: "M 564 96 C 564 142, 450 138, 450 180" },
        { d: "M 310 230 C 310 274, 166 268, 166 316" },
        { d: "M 390 230 L 390 316" },
        { d: "M 470 230 C 470 274, 614 268, 614 316" },
        { d: "M 166 376 C 166 420, 191 416, 191 456" },
        { d: "M 390 376 L 390 456" },
        { d: "M 614 376 C 614 420, 589 416, 589 456" },
      ],
    },
    workflow: {
      width: 660,
      height: 492,
      groups: [
        { label: "Monorepo Setup", x: 185, y: 18, w: 290, h: 334 },
        { label: "Concurrent Dev Stack", x: 45, y: 386, w: 570, h: 88 },
      ],
      nodes: [
        { id: "w1", x: 220, y: 52, w: 220, h: 48, label: "Clone Monorepo" },
        { id: "w2", x: 220, y: 124, w: 220, h: 48, label: "npm install (Workspaces)" },
        { id: "w3", x: 220, y: 196, w: 220, h: 48, label: "Configure Service .env" },
        { id: "w4", x: 220, y: 268, w: 220, h: 52, label: "npm run dev", sub: "concurrently (8 processes)" },
        {
          id: "w5",
          x: 72,
          y: 410,
          w: 158,
          h: 48,
          label: "Customer App",
          sub: "localhost:5173",
        },
        {
          id: "w6",
          x: 251,
          y: 410,
          w: 158,
          h: 48,
          label: "API Gateway",
          sub: "localhost:4000",
        },
        {
          id: "w7",
          x: 430,
          y: 410,
          w: 158,
          h: 48,
          label: "Admin & Partner",
          sub: ":5175 · :5176",
        },
      ],
      edges: [
        { d: "M 330 100 L 330 122" },
        { d: "M 330 172 L 330 194" },
        { d: "M 330 244 L 330 266" },
        { d: "M 275 320 C 275 366, 151 356, 151 408" },
        { d: "M 330 320 L 330 408" },
        { d: "M 385 320 C 385 366, 509 356, 509 408" },
      ],
    },
    deployment: {
      width: 680,
      height: 492,
      groups: [
        { label: "Release Pipeline", x: 190, y: 18, w: 300, h: 334 },
        { label: "Production Targets", x: 40, y: 386, w: 600, h: 88 },
      ],
      nodes: [
        { id: "d1", x: 225, y: 52, w: 230, h: 48, label: "Workspace Lint Checks" },
        { id: "d2", x: 225, y: 124, w: 230, h: 48, label: "npm run build (apps/*)" },
        { id: "d3", x: 225, y: 196, w: 230, h: 48, label: "Docker (prago_net)" },
        { id: "d4", x: 225, y: 268, w: 230, h: 52, label: "DB & Auth Healthcheck", sub: "127.0.0.1 bind · requirepass" },
        {
          id: "d5",
          x: 68,
          y: 410,
          w: 168,
          h: 48,
          label: "Vercel Portals",
          sub: "prago-medical.vercel.app",
        },
        {
          id: "d6",
          x: 256,
          y: 410,
          w: 168,
          h: 48,
          label: "MySQL 8.0",
          sub: "prago_mysql :3306",
        },
        {
          id: "d7",
          x: 444,
          y: 410,
          w: 168,
          h: 48,
          label: "Redis 7",
          sub: "prago_redis :6379",
        },
      ],
      edges: [
        { d: "M 340 100 L 340 122" },
        { d: "M 340 172 L 340 194" },
        { d: "M 340 244 L 340 266" },
        { d: "M 280 320 C 280 366, 152 356, 152 408" },
        { d: "M 340 320 L 340 408" },
        { d: "M 400 320 C 400 366, 528 356, 528 408" },
      ],
    },
    db: {
      width: 720,
      height: 484,
      groups: [
        { label: "Redis & Auth Layer", x: 95, y: 18, w: 530, h: 90 },
        { label: "MySQL 8.0 (prago_db · schema.sql + phase2)", x: 45, y: 140, w: 630, h: 326 },
      ],
      nodes: [
        { id: "c1", x: 120, y: 48, w: 144, h: 44, label: "Supabase Auth" },
        { id: "c2", x: 288, y: 48, w: 144, h: 44, label: "OTP Limits" },
        { id: "c3", x: 456, y: 48, w: 144, h: 44, label: "Session Cache" },

        {
          id: "t1",
          x: 85,
          y: 176,
          w: 255,
          h: 62,
          label: "users → patients",
          sub: "email UNIQUE · role ENUM",
        },
        {
          id: "t2",
          x: 380,
          y: 176,
          w: 255,
          h: 62,
          label: "doctor_profiles",
          sub: "license · fee · verification",
        },
        {
          id: "t3",
          x: 215,
          y: 276,
          w: 290,
          h: 62,
          label: "consultations",
          sub: "chat/audio/video · payment_status",
        },
        {
          id: "t4",
          x: 85,
          y: 376,
          w: 255,
          h: 62,
          label: "ai_consultations → responses",
          sub: "symptoms · risk_level ENUM",
        },
        {
          id: "t5",
          x: 380,
          y: 376,
          w: 255,
          h: 62,
          label: "reports · messages · rx",
          sub: "medical_reports · prescriptions",
        },
      ],
      edges: [
        { d: "M 192 92 C 192 134, 212 130, 212 174" },
        { d: "M 528 92 C 528 134, 507 130, 507 174" },
        { d: "M 212 238 C 212 262, 300 250, 300 274" },
        { d: "M 507 238 C 507 262, 420 250, 420 274" },
        { d: "M 300 338 C 300 362, 212 350, 212 374" },
        { d: "M 420 338 C 420 362, 507 350, 507 374" },
      ],
    },
  },

  "VELOCITY-X": {
    architecture: {
      width: 780,
      height: 556,
      groups: [
        { label: "Hardware & Input", x: 145, y: 18, w: 490, h: 96 },
        { label: "Game Engine", x: 205, y: 152, w: 370, h: 96 },
        { label: "Simulation & UI", x: 40, y: 286, w: 700, h: 108 },
        { label: "Offline Layer", x: 75, y: 432, w: 630, h: 106 },
      ],
      nodes: [
        { id: "i1", x: 168, y: 48, w: 136, h: 48, label: "Touch Pedals" },
        { id: "i2", x: 322, y: 48, w: 136, h: 48, label: "Gyroscope Tilt" },
        { id: "i3", x: 476, y: 48, w: 136, h: 48, label: "Haptic Engine" },

        {
          id: "eng",
          x: 245,
          y: 182,
          w: 290,
          h: 48,
          label: "Engine.ts (WebGL 2.0)",
          sub: "60–120 FPS · Zero-GC Pools",
        },

        {
          id: "ai",
          x: 68,
          y: 318,
          w: 196,
          h: 58,
          label: "Traffic & Police AI",
          sub: "8-Wave Slalom · PIT Chase",
        },
        {
          id: "au",
          x: 292,
          y: 318,
          w: 196,
          h: 58,
          label: "AudioManager.ts",
          sub: "Web Audio Synth (0 MB)",
        },
        {
          id: "hud",
          x: 516,
          y: 318,
          w: 196,
          h: 58,
          label: "React MobileHUD",
          sub: "20 Hz Telemetry Bridge",
        },

        {
          id: "s1",
          x: 104,
          y: 458,
          w: 174,
          h: 64,
          label: "Cache-First SW",
          sub: "Airplane Mode PWA",
          cylinder: true,
        },
        {
          id: "s2",
          x: 303,
          y: 458,
          w: 174,
          h: 64,
          label: "Storage.ts",
          sub: "Coins · High Scores",
          cylinder: true,
        },
        {
          id: "s3",
          x: 502,
          y: 458,
          w: 174,
          h: 64,
          label: "Native Wrappers",
          sub: "Capacitor · Electron",
          cylinder: true,
        },
      ],
      edges: [
        { d: "M 236 96 C 236 142, 330 138, 330 180" },
        { d: "M 390 96 L 390 180" },
        { d: "M 544 96 C 544 142, 450 138, 450 180" },
        { d: "M 310 230 C 310 274, 166 268, 166 316" },
        { d: "M 390 230 L 390 316" },
        { d: "M 470 230 C 470 274, 614 268, 614 316" },
        { d: "M 166 376 C 166 420, 191 416, 191 456" },
        { d: "M 390 376 L 390 456" },
        { d: "M 614 376 C 614 420, 589 416, 589 456" },
      ],
    },
    workflow: {
      width: 660,
      height: 492,
      groups: [
        { label: "Local Setup", x: 185, y: 18, w: 290, h: 334 },
        { label: "Dev Targets", x: 45, y: 386, w: 570, h: 88 },
      ],
      nodes: [
        { id: "w1", x: 220, y: 52, w: 220, h: 48, label: "Clone Repo" },
        { id: "w2", x: 220, y: 124, w: 220, h: 48, label: "npm install" },
        { id: "w3", x: 220, y: 196, w: 220, h: 48, label: "npm run dev" },
        { id: "w4", x: 220, y: 268, w: 220, h: 52, label: "Tune Physics & Audio", sub: "Vite HMR (--host)" },
        {
          id: "w5",
          x: 72,
          y: 410,
          w: 158,
          h: 48,
          label: "Browser",
          sub: "localhost:3000",
        },
        {
          id: "w6",
          x: 251,
          y: 410,
          w: 158,
          h: 48,
          label: "Mobile WiFi",
          sub: "Touch & Gyro Test",
        },
        {
          id: "w7",
          x: 430,
          y: 410,
          w: 158,
          h: 48,
          label: "Offline PWA",
          sub: "sw.js Cache Test",
        },
      ],
      edges: [
        { d: "M 330 100 L 330 122" },
        { d: "M 330 172 L 330 194" },
        { d: "M 330 244 L 330 266" },
        { d: "M 275 320 C 275 366, 151 356, 151 408" },
        { d: "M 330 320 L 330 408" },
        { d: "M 385 320 C 385 366, 509 356, 509 408" },
      ],
    },
    deployment: {
      width: 680,
      height: 492,
      groups: [
        { label: "CI / CD Pipeline", x: 190, y: 18, w: 300, h: 334 },
        { label: "Distribution Targets", x: 40, y: 386, w: 600, h: 88 },
      ],
      nodes: [
        { id: "d1", x: 225, y: 52, w: 230, h: 48, label: "GitHub Push (main)" },
        { id: "d2", x: 225, y: 124, w: 230, h: 48, label: "tsc && vite build" },
        { id: "d3", x: 225, y: 196, w: 230, h: 48, label: "deploy.yml (Pages)" },
        { id: "d4", x: 225, y: 268, w: 230, h: 52, label: "cap sync & electron", sub: "APK + Windows EXE" },
        {
          id: "d5",
          x: 68,
          y: 410,
          w: 168,
          h: 48,
          label: "GitHub Pages",
          sub: "Offline Web PWA",
        },
        {
          id: "d6",
          x: 256,
          y: 410,
          w: 168,
          h: 48,
          label: "Android APK",
          sub: "Capacitor 8.5",
        },
        {
          id: "d7",
          x: 444,
          y: 410,
          w: 168,
          h: 48,
          label: "Windows EXE",
          sub: "Electron 44",
        },
      ],
      edges: [
        { d: "M 340 100 L 340 122" },
        { d: "M 340 172 L 340 194" },
        { d: "M 340 244 L 340 266" },
        { d: "M 280 320 C 280 366, 152 356, 152 408" },
        { d: "M 340 320 L 340 408" },
        { d: "M 400 320 C 400 366, 528 356, 528 408" },
      ],
    },
    db: {
      width: 720,
      height: 412,
      groups: [
        { label: "Offline Cache Layer", x: 95, y: 18, w: 530, h: 90 },
        { label: "Runtime Memory & Local Storage", x: 45, y: 140, w: 630, h: 254 },
      ],
      nodes: [
        { id: "c1", x: 120, y: 48, w: 144, h: 44, label: "sw.js Assets" },
        { id: "c2", x: 288, y: 48, w: 144, h: 44, label: "Draco Decoders" },
        { id: "c3", x: 456, y: 48, w: 144, h: 44, label: "version.json OTA" },

        {
          id: "t1",
          x: 215,
          y: 176,
          w: 290,
          h: 62,
          label: "Zero-GC Object Pools",
          sub: "16 Vehicles · Particles · AABBs",
        },
        {
          id: "t2",
          x: 85,
          y: 296,
          w: 255,
          h: 62,
          label: "Storage.ts Ledger",
          sub: "Coins · High Score · Cars",
        },
        {
          id: "t3",
          x: 380,
          y: 296,
          w: 255,
          h: 62,
          label: "Settings State",
          sub: "Gyro · Audio · Graphics",
        },
      ],
      edges: [
        { d: "M 192 92 C 192 134, 290 130, 290 174" },
        { d: "M 360 92 L 360 174" },
        { d: "M 528 92 C 528 134, 430 130, 430 174" },
        { d: "M 300 238 C 300 268, 212 260, 212 294" },
        { d: "M 420 238 C 420 268, 507 260, 507 294" },
      ],
    },
  },

  "Promptly-AI": {
    architecture: {
      width: 780,
      height: 556,
      groups: [
        { label: "Studio Interface", x: 205, y: 18, w: 370, h: 96 },
        { label: "Python Orchestrator", x: 205, y: 152, w: 370, h: 96 },
        { label: "Inference & Enhancement", x: 40, y: 286, w: 700, h: 108 },
        { label: "Local Storage", x: 145, y: 432, w: 490, h: 106 },
      ],
      nodes: [
        {
          id: "ui",
          x: 245,
          y: 48,
          w: 290,
          h: 48,
          label: "Gradio Web UI (:7860)",
          sub: "txt2img · img2img · Inpaint",
        },
        {
          id: "py",
          x: 245,
          y: 182,
          w: 290,
          h: 48,
          label: "launch.py Backend",
          sub: "Prompt Weight Parser · Seed",
        },
        {
          id: "sd",
          x: 68,
          y: 318,
          w: 196,
          h: 58,
          label: "Stable Diffusion",
          sub: "PyTorch / CUDA Engine",
        },
        {
          id: "up",
          x: 292,
          y: 318,
          w: 196,
          h: 58,
          label: "Neural Upscalers",
          sub: "RealESRGAN · SwinIR",
        },
        {
          id: "ff",
          x: 516,
          y: 318,
          w: 196,
          h: 58,
          label: "Face Restoration",
          sub: "GFPGAN · CodeFormer",
        },
        {
          id: "m1",
          x: 182,
          y: 458,
          w: 190,
          h: 64,
          label: "Checkpoints",
          sub: "Models · Embeddings",
          cylinder: true,
        },
        {
          id: "m2",
          x: 408,
          y: 458,
          w: 190,
          h: 64,
          label: "Output Gallery",
          sub: "PNG Info Metadata",
          cylinder: true,
        },
      ],
      edges: [
        { d: "M 390 96 L 390 180" },
        { d: "M 310 230 C 310 274, 166 268, 166 316" },
        { d: "M 390 230 L 390 316" },
        { d: "M 470 230 C 470 274, 614 268, 614 316" },
        { d: "M 225 376 C 225 420, 277 416, 277 456" },
        { d: "M 555 376 C 555 420, 503 416, 503 456" },
      ],
    },
    workflow: {
      width: 620,
      height: 430,
      groups: [{ label: "Local Bootstrap", x: 160, y: 18, w: 300, h: 390 }],
      nodes: [
        { id: "w1", x: 195, y: 54, w: 230, h: 52, label: "Clone Repo" },
        { id: "w2", x: 195, y: 138, w: 230, h: 52, label: "webui-user.bat / .sh" },
        { id: "w3", x: 195, y: 222, w: 230, h: 52, label: "Auto venv + Models" },
        {
          id: "w4",
          x: 195,
          y: 306,
          w: 230,
          h: 58,
          label: "Open Studio",
          sub: "http://127.0.0.1:7860",
        },
      ],
      edges: [
        { d: "M 310 106 L 310 136" },
        { d: "M 310 190 L 310 220" },
        { d: "M 310 274 L 310 304" },
      ],
    },
    deployment: {
      width: 620,
      height: 430,
      groups: [{ label: "Runtime Environment", x: 160, y: 18, w: 300, h: 390 }],
      nodes: [
        { id: "d1", x: 195, y: 54, w: 230, h: 52, label: "Python 3.10+ & Git" },
        { id: "d2", x: 195, y: 138, w: 230, h: 52, label: "CUDA GPU Detection" },
        { id: "d3", x: 195, y: 222, w: 230, h: 52, label: "CPU Fallback Ready" },
        {
          id: "d4",
          x: 195,
          y: 306,
          w: 230,
          h: 58,
          label: "Localhost Server",
          sub: "127.0.0.1:7860 (MIT)",
        },
      ],
      edges: [
        { d: "M 310 106 L 310 136" },
        { d: "M 310 190 L 310 220" },
        { d: "M 310 274 L 310 304" },
      ],
    },
    db: {
      width: 680,
      height: 400,
      groups: [
        { label: "Local Weight Store", x: 95, y: 18, w: 490, h: 90 },
        { label: "Pipeline & Reproducibility", x: 115, y: 140, w: 450, h: 242 },
      ],
      nodes: [
        { id: "c1", x: 120, y: 48, w: 136, h: 44, label: "Base .ckpt" },
        { id: "c2", x: 272, y: 48, w: 136, h: 44, label: "Embeddings" },
        { id: "c3", x: 424, y: 48, w: 136, h: 44, label: "Upscale Weights" },
        {
          id: "t1",
          x: 190,
          y: 176,
          w: 300,
          h: 62,
          label: "Generation Pipeline",
          sub: "txt2img · img2img · Inpaint",
        },
        {
          id: "t2",
          x: 190,
          y: 284,
          w: 300,
          h: 62,
          label: "PNG Info Metadata",
          sub: "Prompt · Seed · CFG · Hash",
        },
      ],
      edges: [
        { d: "M 188 92 C 188 134, 275 130, 275 174" },
        { d: "M 340 92 L 340 174" },
        { d: "M 492 92 C 492 134, 405 130, 405 174" },
        { d: "M 340 238 L 340 282" },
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

  // Auto-bucket nodes by their visual group for zero-clip mobile vertical flow
  const groupedMobile = spec.groups.map((g) => ({
    label: g.label,
    nodes: spec.nodes.filter((n) => {
      const cy = n.y + n.h / 2;
      return cy >= g.y && cy <= g.y + g.h;
    }),
  }));

  return (
    <div className="space-y-4">
      {/* Minimal Responsive Pill Tabs — 2x2 Grid on Phone, Clean Inline Row on Tablet & Desktop */}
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

      {/* PHONE & PORTRAIT TABLET NATIVE FLOW (< 768px): Zero Clipping, Zero Tiny SVG Text */}
      <div
        role="img"
        aria-label={`${slug} ${activeTab} responsive diagram`}
        className="rounded-2xl border border-white/10 bg-[#0D0C0B] p-4 sm:p-5 md:hidden"
      >
        <div className="space-y-1.5">
          {groupedMobile.map((group, gIdx) => {
            const tabletGrid =
              group.nodes.length === 1
                ? "grid-cols-1"
                : group.nodes.length === 2
                  ? "grid-cols-1 sm:grid-cols-2"
                  : group.nodes.length === 3
                    ? "grid-cols-1 sm:grid-cols-3"
                    : "grid-cols-1 sm:grid-cols-2";

            return (
              <div key={group.label}>
                <div className="relative rounded-xl border border-white/12 bg-[#13110F] px-3 pt-5 pb-3 sm:px-4 sm:pt-6 sm:pb-4">
                  <span className="absolute -top-2.5 left-3 rounded-full border border-[#D2AE85]/30 bg-[#1C1915] px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-[#DFBE97] sm:left-4 sm:text-[11px]">
                    {group.label}
                  </span>

                  <div className={`grid gap-2 sm:gap-2.5 ${tabletGrid}`}>
                    {group.nodes.map((node) => (
                      <div
                        key={node.id}
                        className={`rounded-lg border px-3 py-2.5 text-center sm:px-3.5 sm:py-3 ${
                          node.cylinder
                            ? "border-[#D2AE85]/28 bg-[#1F1C18]"
                            : "border-white/16 bg-[#1A1815]"
                        }`}
                      >
                        <p className="text-[13px] font-semibold leading-snug text-[#FAF7F2] sm:text-sm">
                          {node.label}
                        </p>
                        {node.sub && (
                          <p className="mt-0.5 text-[11px] leading-snug text-[#BEB6AC] sm:text-xs">
                            {node.sub}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {gIdx < groupedMobile.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex flex-col items-center py-1"
                  >
                    <div className="h-2.5 w-px bg-[#D2AE85]/50 sm:h-3" />
                    <ArrowDown className="h-3.5 w-3.5 text-[#D2AE85]/80 sm:h-4 sm:w-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* LANDSCAPE TABLET, LAPTOP & DESKTOP SVG BLUEPRINT (>= 768px) */}
      <div className="hidden rounded-2xl border border-white/10 bg-[#0D0C0B] p-6 md:block lg:p-8">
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
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="rgba(210,174,133,0.72)" />
            </marker>
          </defs>

          {/* Grouped Layer Containers (Top-left crisp label, never crossed by center arrows) */}
          {spec.groups.map((g) => {
            const labelW = Math.min(g.w - 28, Math.max(72, g.label.length * 7.2 + 22));
            return (
              <g key={g.label}>
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  rx={12}
                  fill="#13110F"
                  stroke="rgba(255,245,232,0.12)"
                  strokeWidth="1"
                />
                <rect
                  x={g.x + 14}
                  y={g.y - 9}
                  width={labelW}
                  height={18}
                  rx={9}
                  fill="#1C1915"
                  stroke="rgba(210,174,133,0.28)"
                  strokeWidth="1"
                />
                <text
                  x={g.x + 14 + labelW / 2}
                  y={g.y + 3.5}
                  textAnchor="middle"
                  fill="#DFBE97"
                  fontSize="10.5"
                  fontWeight="600"
                  letterSpacing="0.02em"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {g.label}
                </text>
              </g>
            );
          })}

          {/* Smooth Curved Flow Connectors */}
          {spec.edges.map((edge, idx) => (
            <path
              key={`${idx}-${edge.d}`}
              d={edge.d}
              fill="none"
              stroke="rgba(210,174,133,0.48)"
              strokeWidth="1.35"
              markerEnd="url(#diagram-arrow)"
            />
          ))}

          {/* Nodes & Cylinders */}
          {spec.nodes.map((n) => {
            const cx = n.x + n.w / 2;
            const cy = n.y + n.h / 2;

            if (n.cylinder) {
              return (
                <g key={n.id}>
                  <path
                    d={`M ${n.x} ${n.y + 10} A ${n.w / 2} 9 0 0 1 ${n.x + n.w} ${n.y + 10} L ${n.x + n.w} ${n.y + n.h - 9} A ${n.w / 2} 9 0 0 1 ${n.x} ${n.y + n.h - 9} Z`}
                    fill="#1A1815"
                    stroke="rgba(255,245,232,0.22)"
                    strokeWidth="1"
                  />
                  <ellipse
                    cx={cx}
                    cy={n.y + 10}
                    rx={n.w / 2}
                    ry={9}
                    fill="#221F1B"
                    stroke="rgba(255,245,232,0.26)"
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={n.y + (n.sub ? 36 : 42)}
                    textAnchor="middle"
                    fill="#FAF7F2"
                    fontSize="13"
                    fontWeight="600"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {n.label}
                  </text>
                  {n.sub && (
                    <text
                      x={cx}
                      y={n.y + 53}
                      textAnchor="middle"
                      fill="#BEB6AC"
                      fontSize="11"
                      style={{ fontFamily: "var(--font-sans)" }}
                    >
                      {n.sub}
                    </text>
                  )}
                </g>
              );
            }

            return (
              <g key={n.id}>
                <rect
                  x={n.x}
                  y={n.y}
                  width={n.w}
                  height={n.h}
                  rx={8}
                  fill="#1A1815"
                  stroke="rgba(255,245,232,0.22)"
                  strokeWidth="1"
                />
                <text
                  x={cx}
                  y={cy + (n.sub ? -5 : 4.5)}
                  textAnchor="middle"
                  fill="#FAF7F2"
                  fontSize="13"
                  fontWeight="600"
                  style={{ fontFamily: "var(--font-sans)" }}
                >
                  {n.label}
                </text>
                {n.sub && (
                  <text
                    x={cx}
                    y={cy + 14}
                    textAnchor="middle"
                    fill="#BEB6AC"
                    fontSize="11"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { DiscordIcon } from "./DiscordIcon";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [copied, setCopied] = useState(false);
  const [discordCopied, setDiscordCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const githubUrl =
    SOCIAL_LINKS.find((s) => s.icon === "github")?.href ||
    "https://github.com/indrajitkumar23541-a11y";
  const linkedinUrl =
    SOCIAL_LINKS.find((s) => s.icon === "linkedin")?.href ||
    "https://www.linkedin.com/in/indrajit-kumar-221284218/";
  const leetcodeUrl =
    SOCIAL_LINKS.find((s) => s.icon === "code")?.href ||
    "https://leetcode.com/u/indrajitkumar23541/";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.discordUsername);
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim() || "Portfolio Contact";
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFeedback({
        type: "error",
        text: "Please fill out your name, email, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({
        type: "error",
        text: "Please provide a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          website,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (res.ok && data.success) {
        setFeedback({
          type: "success",
          text: `Thank you, ${cleanName}! Your message has been sent to ${SITE_CONFIG.email}.`,
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Unable to deliver right now. Please try emailing directly.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network error while sending message. Please try emailing directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--ivory-band)] py-8 text-[var(--ivory-text)] sm:py-10 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 xl:px-14">
        {/* Subtle oversized background "Contact" watermark */}
        <span
          aria-hidden="true"
          data-watermark
          className="font-display pointer-events-none absolute -top-6 left-4 select-none text-[4.5rem] font-bold leading-none tracking-tight text-[#C49A6C]/[0.12] sm:-top-10 sm:left-[12%] sm:text-[6.5rem] lg:-top-12 lg:left-[14%] lg:text-[7.5rem]"
        >
          Contact
        </span>

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Direct Contact Info + IndraIntel Copilot Card */}
          <div className="space-y-6 lg:col-span-5" data-reveal>
            <div>
              <p className="font-mono-tech text-xs font-medium text-[#8B643D] dark:text-[#C49A6C]">
                05. Contact
              </p>
              <h2 className="font-display mt-2 text-2xl font-semibold leading-[1.12] tracking-[-0.02em] sm:text-3xl lg:text-[2.35rem]">
                Let&apos;s Build Something Great.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ivory-muted)]">
                Open to SDE roles, internships, and technical collaborations. Feel free to reach out directly or send a message using the form.
              </p>
            </div>

            <div className="space-y-3">
              <div
                data-oled-card
                className="ivory-glass-card flex items-center justify-between gap-3 overflow-hidden rounded-xl border border-[var(--border)] px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/50"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ivory-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="block truncate text-sm font-medium hover:text-[#8B643D] dark:hover:text-[#C49A6C]"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 text-xs font-medium transition-colors hover:border-[#C49A6C]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div
                data-oled-card
                className="ivory-glass-card flex items-center gap-2.5 overflow-hidden rounded-xl border border-[var(--border)] px-4 py-3 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/50"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#8B643D] dark:text-[#C49A6C]" />
                <span>{SITE_CONFIG.location}</span>
              </div>
            </div>

            {/* Social Row: Balanced 2x2 Pill Grid on Phones, Clean Single Row on Tablet/Desktop */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ivory-glass-card inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] sm:justify-start"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ivory-glass-card inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] sm:justify-start"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ivory-glass-card inline-flex min-h-[38px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] sm:justify-start"
              >
                <span>LeetCode</span>
              </a>
              <button
                type="button"
                onClick={handleCopyDiscord}
                title={`Discord: ${SITE_CONFIG.discordUsername} (Click to copy)`}
                className="ivory-glass-card inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] sm:justify-start"
              >
                {discordCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <DiscordIcon className="h-3.5 w-3.5 text-[#8B643D] dark:text-[#C49A6C]" />
                    <span>Discord</span>
                  </>
                )}
              </button>
            </div>

            {/* Compact IndraIntel AI Shortcut Card */}
            <div
              data-oled-card
              className="oled-glass-card group flex flex-row items-center justify-between gap-3 overflow-hidden rounded-xl border p-4 text-[#FAF7F2] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/45"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C49A6C]/15 text-[#C49A6C] transition-transform duration-300 group-hover:scale-105">
                  <Bot className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-display truncate text-sm font-medium">
                    IndraIntel AI Copilot
                  </p>
                  <p className="text-[11px] leading-snug text-[#A6A098]">
                    Ask anything about my projects &amp; skills
                  </p>
                </div>
              </div>
              <Link
                href="/chat"
                className="oled-bronze-btn inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#141210] transition-all duration-300 sm:px-4"
              >
                <span>Chat</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Direct Contact Form */}
          <div className="lg:col-span-7" data-reveal>
            <form
              data-oled-card
              onSubmit={handleContactSubmit}
              noValidate
              className="oled-glass-card overflow-hidden rounded-2xl border p-5 text-[#FAF7F2] sm:p-6"
            >
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="min-w-0">
                  <h3 className="font-display text-xl font-semibold">
                    Send a Direct Message
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A098]">
                    Dispatched directly to{" "}
                    <span className="whitespace-nowrap">{SITE_CONFIG.email}</span>
                  </p>
                </div>
                <Mail className="h-5 w-5 shrink-0 text-[#C49A6C]" />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#D6CFC5]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-base text-[#F4F0E9] placeholder:text-white/35 focus:border-[#C49A6C] focus:outline-none sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#D6CFC5]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-base text-[#F4F0E9] placeholder:text-white/35 focus:border-[#C49A6C] focus:outline-none sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-[#D6CFC5]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="SDE Role / Internship / Collaboration"
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-base text-[#F4F0E9] placeholder:text-white/35 focus:border-[#C49A6C] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#D6CFC5]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Hi Indrajit, we'd love to connect..."
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-base text-[#F4F0E9] placeholder:text-white/35 focus:border-[#C49A6C] focus:outline-none sm:text-sm"
                />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={submitting}
                  className="oled-bronze-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-[#141210] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-xs text-[#A6A098] underline-offset-4 hover:text-[#C49A6C] hover:underline"
                >
                  Or email directly
                </a>
              </div>

              {feedback && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-2.5 text-xs ${
                    feedback.type === "success"
                      ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                      : "border-red-500/30 bg-red-500/10 text-red-300"
                  }`}
                >
                  <p>{feedback.text}</p>
                  {feedback.type === "error" && (
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="mt-1.5 inline-block font-medium text-[#D2AE85] underline underline-offset-4 hover:text-[#DFC09C]"
                    >
                      Open email client ({SITE_CONFIG.email}) →
                    </a>
                  )}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

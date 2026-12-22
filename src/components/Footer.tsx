"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Download,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { PROJECTS, SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";
import { DiscordIcon } from "./DiscordIcon";

const FOOTER_NAV = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const FEATURED_SOCIAL_ICONS = ["github", "linkedin", "code", "twitter", "instagram"] as const;

function renderSocialIcon(icon: (typeof FEATURED_SOCIAL_ICONS)[number]) {
  switch (icon) {
    case "github":
      return <Github className="h-4 w-4" />;
    case "linkedin":
      return <Linkedin className="h-4 w-4" />;
    case "code":
      return <Code2 className="h-4 w-4" />;
    case "twitter":
      return <Twitter className="h-4 w-4" />;
    case "instagram":
      return <Instagram className="h-4 w-4" />;
  }
}

export function Footer() {
  const [discordCopied, setDiscordCopied] = useState(false);

  const socials = SOCIAL_LINKS.filter((item) =>
    (FEATURED_SOCIAL_ICONS as readonly string[]).includes(item.icon)
  );

  const handleCopyDiscord = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.discordUsername);
      setDiscordCopied(true);
      setTimeout(() => setDiscordCopied(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  const handleSectionScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    e.preventDefault();
    const headerOffset = 64;
    const targetTop =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top: sectionId === "hero" ? 0 : Math.max(0, targetTop),
      behavior: "smooth",
    });

    if (window.location.hash !== `#${sectionId}`) {
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", "#hero");
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0F0E0D] text-[#F4F0E9]">
      {/* Subtle studio bronze ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[42rem] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(196, 154, 108, 0.28), transparent 72%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 pt-12 pb-[max(1.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:pt-14 lg:px-14 lg:pt-16">
        <div
          data-stagger-group
          className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 lg:grid-cols-12 lg:gap-12 lg:pb-12"
        >
          {/* Left Identity & CTAs */}
          <div data-stagger-item className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#hero"
                onClick={(e) => handleSectionScroll(e, "hero")}
                className="inline-flex items-center gap-2.5 text-left"
              >
                <span className="font-display text-xl font-bold tracking-tight text-[#C49A6C]">
                  {SITE_CONFIG.shortMark}
                </span>
                <span className="font-display text-lg font-semibold tracking-tight text-[#F4F0E9]">
                  {SITE_CONFIG.name}
                </span>
              </a>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#D6CFC5]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                <span>{SITE_CONFIG.availability}</span>
              </span>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#A6A098]">
              {SITE_CONFIG.supportingCopy}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#8E8880]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>{SITE_CONFIG.location}</span>
              </span>
              <span aria-hidden="true" className="text-white/20">
                •
              </span>
              <span>B.Tech CSE (2023 – 2027)</span>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={SITE_CONFIG.resumePath}
                download={SITE_CONFIG.resumeFilename}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-[#D2AE85] px-5 py-2 text-xs font-semibold text-[#141210] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DFC09C] sm:w-auto"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download Resume</span>
              </a>

              <Link
                href="/chat"
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-2 text-xs font-medium text-[#F4F0E9] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:text-[#D2AE85] sm:w-auto"
              >
                <Bot className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>Ask IndraIntel AI</span>
              </Link>
            </div>
          </div>

          {/* Right Multi-Column Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {/* Column 1: Section Navigation */}
            <div data-stagger-item>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C49A6C]">
                Navigation
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_NAV.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleSectionScroll(e, item.id)}
                      className="inline-block text-[#C9C2B8] transition-colors hover:text-[#D2AE85]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: Featured Projects & Assistant */}
            <div data-stagger-item>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C49A6C]">
                Featured Work
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {PROJECTS.map((project) => (
                  <li key={project.id}>
                    <a
                      href={project.liveUrl || project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1 text-[#C9C2B8] transition-colors hover:text-[#D2AE85]"
                    >
                      <span>{project.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
                <li>
                  <Link
                    href="/chat"
                    className="group inline-flex items-center gap-1 text-[#C9C2B8] transition-colors hover:text-[#D2AE85]"
                  >
                    <span>IndraIntel Chat</span>
                    <ArrowUpRight className="h-3 w-3 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Direct Contact & Socials */}
            <div data-stagger-item className="col-span-2 min-w-0 sm:col-span-1">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C49A6C]">
                Connect
              </p>
              <div className="mt-4 space-y-2.5 text-sm">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-2 break-all text-[#C9C2B8] transition-colors hover:text-[#D2AE85]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C49A6C]" />
                  <span>{SITE_CONFIG.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center gap-2 text-[#C9C2B8] transition-colors hover:text-[#D2AE85]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#C49A6C]" />
                  <span>{SITE_CONFIG.phone}</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D6CFC5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:text-[#D2AE85]"
                  >
                    {renderSocialIcon(
                      item.icon as (typeof FEATURED_SOCIAL_ICONS)[number]
                    )}
                  </a>
                ))}

                <button
                  type="button"
                  onClick={handleCopyDiscord}
                  aria-label={`Copy Discord username ${SITE_CONFIG.discordUsername}`}
                  title={
                    discordCopied
                      ? `Copied: ${SITE_CONFIG.discordUsername}`
                      : `Discord: ${SITE_CONFIG.discordUsername} (Click to copy)`
                  }
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#D6CFC5] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] hover:text-[#D2AE85]"
                >
                  {discordCopied ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <DiscordIcon className="h-4 w-4" />
                  )}
                </button>
              </div>
              {discordCopied && (
                <p className="mt-2 font-mono-tech text-[11px] text-emerald-400">
                  Copied Discord: {SITE_CONFIG.discordUsername}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-xs text-[#8E8880] sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <p className="font-mono-tech text-[11px] tracking-wide text-[#7E7870]">
            {SITE_CONFIG.shortLocation} • Built with Next.js &amp; Tailwind CSS
          </p>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-4 py-1.5 text-xs font-medium text-[#D6CFC5] transition-colors hover:border-[#C49A6C] hover:text-[#D2AE85]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

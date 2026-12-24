import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  Bot,
  Code2,
  Cpu,
  FileText,
} from "lucide-react";
import { ABOUT_CONTENT, SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

export function AboutSection() {
  const githubUrl =
    SOCIAL_LINKS.find((s) => s.icon === "github")?.href ||
    "https://github.com/indrajitkumar23541-a11y";
  const linkedinUrl =
    SOCIAL_LINKS.find((s) => s.icon === "linkedin")?.href ||
    "https://www.linkedin.com/in/indrajit-kumar-221284218/";
  const leetcodeUrl =
    SOCIAL_LINKS.find((s) => s.icon === "code")?.href ||
    "https://leetcode.com/u/indrajitkumar23541/";

  return (
    <section
      id="about"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--ivory-band)] py-8 text-[var(--ivory-text)] sm:py-10 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 xl:px-14">
        {/* Subtle oversized background "About" watermark */}
        <span
          aria-hidden="true"
          data-watermark
          className="font-display pointer-events-none absolute -top-6 left-4 select-none text-[4.5rem] font-bold leading-none tracking-tight text-[#C49A6C]/[0.12] sm:-top-10 sm:left-[12%] sm:text-[6.5rem] lg:-top-12 lg:left-[14%] lg:text-[7.5rem]"
        >
          About
        </span>

        {/* Upper Tier: Editorial Bio + Quick Actions (Left) & Recruiter Snapshot Card (Right) */}
        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-7" data-reveal>
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-mono-tech text-xs font-medium text-[#8B643D] dark:text-[#C49A6C]">
                {ABOUT_CONTENT.eyebrow}
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ivory-text)]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>{SITE_CONFIG.availability}</span>
              </span>
            </div>

            <h2 className="font-display mt-2.5 text-2xl font-semibold leading-[1.08] tracking-[-0.025em] sm:text-3xl lg:text-[2.45rem]">
              {ABOUT_CONTENT.title}
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ivory-muted)] sm:text-[15px]">
              {ABOUT_CONTENT.bio}
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ivory-muted)]">
              {ABOUT_CONTENT.secondaryBio}
            </p>

            {/* Recruiter Quick Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#161412] px-5 py-2 text-xs font-semibold text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_12px_28px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#26221E] dark:oled-bronze-btn dark:text-[#141210] sm:text-sm"
              >
                <FileText className="h-3.5 w-3.5 text-[#C49A6C] dark:text-[#141210]" />
                <span>View Resume PDF</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <Link
                href="/chat"
                className="ivory-glass-card group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2 text-xs font-medium text-[var(--ivory-text)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C] sm:text-sm"
              >
                <Bot className="h-3.5 w-3.5 text-[#8B643D] dark:text-[#C49A6C]" />
                <span>Ask IndraIntel AI</span>
              </Link>

              <div className="flex items-center gap-3 pl-1 text-xs font-medium text-[var(--ivory-muted)]">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 transition-colors hover:text-[#8B643D] dark:hover:text-[#C49A6C]"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <span aria-hidden="true" className="opacity-40">
                  /
                </span>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 transition-colors hover:text-[#8B643D] dark:hover:text-[#C49A6C]"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <span aria-hidden="true" className="opacity-40">
                  /
                </span>
                <a
                  href={leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 transition-colors hover:text-[#8B643D] dark:hover:text-[#C49A6C]"
                >
                  <span>LeetCode</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Dark Studio Recruiter Snapshot & Philosophy Card */}
          <div className="lg:col-span-5" data-reveal>
            <div
              data-oled-card
              className="oled-glass-card relative overflow-hidden rounded-2xl border p-6 text-[#FAF7F2] transition-all duration-500 hover:-translate-y-1 hover:border-[#C49A6C]/40 sm:p-7"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 85% 15%, rgba(196, 154, 108, 0.22) 0%, transparent 55%)",
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#C49A6C]">
                    Recruiter Snapshot
                  </span>
                  <span className="font-display text-xs font-semibold text-[#A6A098]">
                    {SITE_CONFIG.shortMark} • 2027
                  </span>
                </div>

                <dl className="mt-4 space-y-3">
                  {ABOUT_CONTENT.recruiterSnapshot.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col gap-0.5 border-b border-white/[0.06] pb-2.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                    >
                      <dt className="font-mono-tech shrink-0 text-[11px] uppercase tracking-wider text-[#8E8880]">
                        {row.label}
                      </dt>
                      <dd className="text-xs font-medium text-[#EFEAE2] sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="font-display text-sm font-medium text-[#D2AE85]">
                    “{ABOUT_CONTENT.quoteTitle}”
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#A6A098]">
                    {ABOUT_CONTENT.quoteBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Tier: 3 Recruiter Value Pillars */}
        <div
          data-stagger-group
          className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-6 md:grid-cols-3 lg:mt-8 lg:gap-5 lg:pt-6"
        >
          {ABOUT_CONTENT.pillars.map((pillar) => (
            <div
              key={pillar.index}
              data-stagger-item
              data-oled-card
              className="ivory-glass-card group overflow-hidden rounded-xl border border-[var(--border)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#C49A6C]/55"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#C49A6C]/15 text-[#8B643D] transition-transform duration-300 group-hover:scale-110 dark:text-[#C49A6C]">
                  {pillar.icon === "code" && <Code2 className="h-4 w-4" />}
                  {pillar.icon === "ai" && <Cpu className="h-4 w-4" />}
                  {pillar.icon === "award" && <Award className="h-4 w-4" />}
                </span>
                <span className="font-mono-tech text-[11px] text-[var(--ivory-muted)]">
                  {pillar.index}
                </span>
              </div>

              <h3 className="font-display mt-3.5 text-sm font-semibold text-[var(--ivory-text)] sm:text-[15px]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ivory-muted)]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

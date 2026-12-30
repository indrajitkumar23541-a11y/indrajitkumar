import { BrainCircuit, Database, Monitor, Server, Trophy } from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/portfolio";

function SkillIcon({
  icon,
  featured,
}: {
  icon: SkillGroup["icon"];
  featured: boolean;
}) {
  const cls = featured
    ? "h-4 w-4 text-[#D2AE85]"
    : "h-4 w-4 text-[#8B643D] dark:text-[#C49A6C]";

  switch (icon) {
    case "frontend":
      return <Monitor className={cls} />;
    case "backend":
      return <Server className={cls} />;
    case "database":
      return <Database className={cls} />;
    case "ai":
      return <BrainCircuit className={cls} />;
    case "problem":
      return <Trophy className={cls} />;
  }
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--ivory-band)] py-7 text-[var(--ivory-text)] sm:py-9 lg:py-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 xl:px-14">
        {/* Subtle oversized background "Skills" watermark (Left-aligned) */}
        <span
          aria-hidden="true"
          data-watermark
          className="font-display pointer-events-none absolute -top-4 left-4 select-none text-[4.5rem] font-bold leading-none tracking-tight text-[#C49A6C]/[0.12] sm:-top-7 sm:left-[8%] sm:text-[6.5rem] lg:-top-9 lg:left-[10%] lg:text-[7.5rem]"
        >
          Skills
        </span>

        {/* Compact Centered Editorial Header */}
        <div data-reveal className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-wider text-[#8B643D] dark:text-[#C49A6C]">
            03 · Technical Expertise
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold leading-[1.08] tracking-[-0.025em] text-[var(--ivory-text)] sm:text-3xl lg:text-[2.25rem]">
            Skills &amp; Technologies
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-balance text-xs leading-relaxed text-[var(--ivory-muted)] sm:max-w-3xl sm:text-sm">
            Full-stack engineering stack across modern interfaces, scalable backends, cloud infrastructure, and applied AI.
          </p>
        </div>

        {/* 2 + 3 Bento Grid Sized Cleanly Within 100vh */}
        <div
          data-stagger-group
          className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-7 lg:grid-cols-6"
        >
          {SKILL_GROUPS.map((group) => {
            const isTopWide = group.id === "frontend" || group.id === "backend";
            const isAiSpotlight = group.id === "ai";
            const isCore = group.id === "core";

            const colSpanClass = isTopWide
              ? "lg:col-span-3"
              : isCore
                ? "md:col-span-2 lg:col-span-2"
                : "lg:col-span-2";

            return (
              <article
                key={group.id}
                data-stagger-item
                data-oled-card
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-all duration-300 hover:-translate-y-1 sm:p-5 ${colSpanClass} ${
                  isAiSpotlight
                    ? "oled-glass-card text-[#FAF7F2] hover:border-[#C49A6C]/50"
                    : "ivory-glass-card border-[var(--border)] text-[var(--ivory-text)] hover:border-[#C49A6C]/55"
                }`}
              >
                {isAiSpotlight && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 88% 14%, rgba(196, 154, 108, 0.22) 0%, transparent 55%)",
                    }}
                  />
                )}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#C49A6C]/15 transition-transform duration-300 group-hover:scale-110">
                        <SkillIcon icon={group.icon} featured={isAiSpotlight} />
                      </span>
                      <h3
                        className={`font-display text-base font-semibold tracking-[-0.015em] sm:text-[1.06rem] ${
                          isAiSpotlight
                            ? "text-[#F4F0E9]"
                            : "text-[var(--ivory-text)]"
                        }`}
                      >
                        {group.title}
                      </h3>
                    </div>

                    <span
                      className={`font-display text-xs font-semibold ${
                        isAiSpotlight
                          ? "text-white/30"
                          : "text-[var(--ivory-muted)]/55"
                      }`}
                    >
                      {group.index}
                    </span>
                  </div>

                  <p
                    className={`mt-2 text-xs leading-snug ${
                      isAiSpotlight
                        ? "text-[#A6A098]"
                        : "text-[var(--ivory-muted)]"
                    }`}
                  >
                    {group.focusLine}
                  </p>
                </div>

                <div
                  className={`relative z-10 mt-3.5 flex flex-wrap gap-1.5 border-t pt-3 ${
                    isAiSpotlight ? "border-white/10" : "border-[var(--border)]"
                  }`}
                >
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                        isAiSpotlight
                          ? "border-white/12 bg-white/[0.05] text-[#EFEAE2] hover:border-[#C49A6C]/50"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ivory-text)] hover:border-[#C49A6C]/50"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

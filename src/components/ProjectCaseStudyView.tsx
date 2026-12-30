import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { ProjectSystemDiagrams } from "./ProjectSystemDiagrams";

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
}

function SectionHeading({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="space-y-1.5 sm:space-y-2">
      <div className="flex items-center gap-2.5">
        <span className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#C49A6C]">
          {index}
        </span>
        <span aria-hidden="true" className="h-px w-6 bg-[#C49A6C]/45" />
      </div>
      <h2 className="font-display text-[1.45rem] font-semibold leading-tight tracking-[-0.02em] text-[#FAF7F2] sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm leading-relaxed text-[#B9B2A8] sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function ProjectCaseStudyView({ project }: ProjectCaseStudyViewProps) {
  const { caseStudy } = project;

  return (
    <div className="min-h-screen bg-[var(--dark-band)] text-[var(--dark-text)]">
      <Navbar />

      <main className="relative overflow-hidden">
        {/* Subtle bronze ambient backlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/3 h-72 w-[48rem] -translate-x-1/2 rounded-full opacity-25 blur-3xl sm:h-80 sm:w-[54rem]"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(196, 154, 108, 0.22), transparent 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1000px] px-4 pt-8 pb-16 sm:px-8 sm:pt-14 sm:pb-28">
          {/* Clean Back Navigation */}
          <Link
            href="/projects"
            className="group inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-[#B9B2A8] transition-colors hover:text-[#E2BF96]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </Link>

          {/* Hero Title Block */}
          <header className="mt-6 sm:mt-8">
            <h1 className="font-display break-words text-[2.1rem] font-bold leading-[1.08] tracking-[-0.03em] text-[#FAF7F2] sm:text-5xl lg:text-[4rem]">
              {project.name}
            </h1>
            <p className="mt-2.5 text-base font-medium text-[#D2AE85] sm:mt-3 sm:text-xl">
              {project.category}
            </p>
            <p className="mt-5 max-w-[840px] text-[15px] leading-[1.78] text-[#D8D1C7] sm:mt-6 sm:text-[18.5px] sm:leading-[1.82]">
              {project.overview}
            </p>

            {/* Responsive Primary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="oled-bronze-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-[#141210] transition-transform duration-200 hover:-translate-y-0.5 sm:w-auto"
                >
                  <span>{project.liveLabel || "Live Demo"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:border-[#C49A6C] hover:text-[#E2BF96] sm:w-auto"
              >
                <Github className="h-4 w-4" />
                <span>Source Code</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" />
              </a>
            </div>
          </header>

          {/* Editorial Content Flow */}
          <div className="mt-10 space-y-11 border-t border-white/10 pt-9 sm:mt-14 sm:space-y-16 sm:pt-12 lg:space-y-20">
            {/* 01 · The Problem / Game Concept / Studio Overview */}
            <section id="problem" className="scroll-mt-24 space-y-3.5 sm:space-y-4">
              <SectionHeading
                index="01"
                title={caseStudy.problemHeading || "The Problem"}
              />
              <p className="text-[15px] leading-[1.8] text-[#D8D1C7] sm:text-[17.5px] sm:leading-[1.85]">
                {caseStudy.problem}
              </p>
            </section>

            {/* 02 · The Solution / Gameplay / Creative Workflow */}
            <section
              id="solution"
              className="scroll-mt-24 space-y-4 border-t border-white/[0.08] pt-10 sm:space-y-5 sm:pt-14"
            >
              <SectionHeading
                index="02"
                title={caseStudy.solutionHeading || "The Solution"}
              />
              <p className="text-[15px] leading-[1.8] text-[#D8D1C7] sm:text-[17.5px] sm:leading-[1.85]">
                {caseStudy.lifecycleSummary}
              </p>
              <ul className="space-y-3 pt-1 sm:space-y-3.5">
                {caseStudy.ideationGoals.map((goal) => {
                  const colonIdx = goal.indexOf(":");
                  const hasLabel = colonIdx > 0 && colonIdx < 52;
                  return (
                    <li
                      key={goal}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.74] text-[#E5DFD6] sm:gap-3 sm:text-[17px] sm:leading-[1.78]"
                    >
                      <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#D2AE85] sm:h-[18px] sm:w-[18px]" />
                      <span>
                        {hasLabel ? (
                          <>
                            <strong className="font-semibold text-[#FAF7F2]">
                              {goal.slice(0, colonIdx + 1)}
                            </strong>{" "}
                            <span className="text-[#D8D1C7]">
                              {goal.slice(colonIdx + 1).trim()}
                            </span>
                          </>
                        ) : (
                          goal
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>

            {/* 03 · Key Challenges */}
            <section
              id="challenges"
              className="scroll-mt-24 space-y-4 border-t border-white/[0.08] pt-10 sm:space-y-5 sm:pt-14"
            >
              <SectionHeading index="03" title="Key Challenges" />
              <ul className="space-y-3 pt-1 sm:space-y-3.5">
                {caseStudy.challenges.map((c) => (
                  <li
                    key={c.challenge}
                    className="flex items-start gap-2.5 text-[15px] leading-[1.74] text-[#E5DFD6] sm:gap-3 sm:text-[17px] sm:leading-[1.78]"
                  >
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#D2AE85] sm:h-[18px] sm:w-[18px]" />
                    <span>
                      <strong className="font-semibold text-[#FAF7F2]">
                        {c.challenge}
                      </strong>{" "}
                      <span className="text-[#D8D1C7]">{c.solution}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 04 · Tech Stack */}
            <section
              id="stack"
              className="scroll-mt-24 space-y-5 border-t border-white/[0.08] pt-10 sm:space-y-6 sm:pt-14"
            >
              <SectionHeading
                index="04"
                title="Tech Stack"
                subtitle={`${caseStudy.architectureTag} · ${caseStudy.deploymentTarget}`}
              />
              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-[#FAF7F2] sm:px-4 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            {/* 05 · System Diagrams (Tabbed SVG Blueprints) */}
            <section
              id="diagrams"
              className="scroll-mt-24 space-y-5 border-t border-white/[0.08] pt-10 sm:space-y-6 sm:pt-14"
            >
              <SectionHeading index="05" title="System Diagrams" />
              <ProjectSystemDiagrams slug={project.slug} />
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

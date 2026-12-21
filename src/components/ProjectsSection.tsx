"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center bg-[var(--dark-band)] py-6 text-[var(--dark-text)] sm:py-8 lg:py-8"
    >
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-8 xl:px-14">
        {/* Centered Editorial Header */}
        <div data-reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium tracking-wider text-[#C49A6C]">
            02 · Selected Work
          </p>
          <h2 className="font-display mt-1.5 text-2xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#F4F0E9] sm:text-3xl lg:text-[2.25rem]">
            Featured Projects
          </h2>
          <p className="mx-auto mt-2 text-xs leading-relaxed text-[#A6A098] sm:text-sm">
            Full-stack platforms, applied AI systems, and real-time 3D web experiences built from architecture to deployment.
          </p>
        </div>

        {/* Single-Row 4-Column Project Showcase */}
        <div
          data-stagger-group
          className="mt-6 grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-3.5 xl:gap-5"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-stagger-item
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1B1815] text-[#F4F0E9] shadow-[var(--shadow-editorial)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C49A6C]/45 hover:shadow-[0_24px_48px_-20px_rgba(196,154,108,0.22)]"
            >
              {/* Interactive Artwork Showcase */}
              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                aria-label={`Open ${project.name} details`}
                className="block w-full overflow-hidden border-b border-white/10 text-left focus-visible:outline-2 focus-visible:outline-[#C49A6C]"
              >
                <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  <ProjectArtwork
                    imagePath={project.imagePath}
                    name={project.name}
                  />
                </div>
              </button>

              {/* Clean Editorial Content */}
              <div className="flex flex-1 flex-col justify-between p-4 lg:p-3.5 xl:p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[#C49A6C]">
                      {project.shortCategory}
                    </span>
                    <span className="font-display text-xs font-semibold text-white/25">
                      {project.index}
                    </span>
                  </div>

                  <h3 className="font-display mt-1.5 text-base font-semibold tracking-[-0.015em] text-[#F4F0E9] sm:text-lg">
                    {project.name}
                  </h3>

                  <p className="mt-1.5 text-xs leading-[1.55] text-[#B9B2A9]">
                    {project.tagline}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    {project.shortTech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-[#D6CFC5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs font-medium">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#D2AE85] px-3 py-1.5 text-[11px] font-semibold text-[#141210] transition-colors hover:bg-[#DFC09C] xl:gap-1.5 xl:px-4 xl:text-xs"
                    >
                      <span>{project.liveLabel || "Live Demo"}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#D2AE85] px-3 py-1.5 text-[11px] font-semibold text-[#141210] transition-colors hover:bg-[#DFC09C] xl:gap-1.5 xl:px-4 xl:text-xs"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}

                  <div className="flex items-center gap-2 xl:gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-[11px] font-medium text-[#A6A098] transition-colors hover:text-[#F4F0E9] xl:text-xs"
                    >
                      Details
                    </button>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub repository`}
                      title="GitHub Repository"
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/12 text-[#D6CFC5] transition-colors hover:border-[#C49A6C] hover:text-[#D2AE85]"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal (full resume highlights & tech stack) */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="animate-modal-in max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#161412] p-5 text-[#F4F0E9] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium text-[#C49A6C]">
                  {selectedProject.index} · {selectedProject.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1 text-xl font-semibold sm:text-2xl"
                >
                  {selectedProject.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/70 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-white/10">
              <ProjectArtwork
                imagePath={selectedProject.imagePath}
                name={selectedProject.name}
                inModal
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#D6CFC5]">
              {selectedProject.overview}
            </p>

            <ul className="mt-4 space-y-2 border-l border-[#C49A6C]/50 pl-4 text-xs leading-relaxed text-[#B9B2A9] sm:text-sm">
              {selectedProject.highlights.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium text-[#E5DFD6]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C49A6C] px-5 py-2.5 text-xs font-semibold text-[#141210] hover:bg-[#D7B288]"
                >
                  <span>{selectedProject.liveLabel || "Live Demo"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium text-[#F4F0E9] hover:border-[#C49A6C] hover:text-[#C49A6C]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

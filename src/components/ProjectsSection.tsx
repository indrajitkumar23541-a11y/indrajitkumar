"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, X } from "lucide-react";
import { PROJECTS, getProjectBySlug, type ProjectItem } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface PillRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

function ProjectActionBar({
  project,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  onOpenCaseStudy: (p: ProjectItem) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [pillRect, setPillRect] = useState<PillRect | null>(null);

  const measureActive = useCallback((index: number) => {
    const el = itemRefs.current[index];
    if (!el) return;
    setPillRect({
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
    });
  }, []);

  useEffect(() => {
    measureActive(activeIndex);
  }, [activeIndex, measureActive]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const update = () => measureActive(activeIndex);
    const observer = new ResizeObserver(update);
    observer.observe(container);
    void document.fonts?.ready.then(update);

    return () => observer.disconnect();
  }, [activeIndex, measureActive]);

  const setItemRef = (idx: number) => (node: HTMLElement | null) => {
    itemRefs.current[idx] = node;
  };

  const getItemClass = (idx: number) => {
    const isActive = activeIndex === idx;
    const fallbackActive = pillRect === null && isActive ? "bg-[#D2AE85]" : "";
    return `relative z-10 inline-flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full px-2 py-1 text-[10.5px] font-semibold transition-colors duration-200 min-[1360px]:px-2.5 min-[1360px]:text-[11px] ${fallbackActive} ${
      isActive ? "text-[#141210]" : "text-[#D6CFC5] hover:text-[#141210]"
    }`;
  };

  return (
    <div
      ref={containerRef}
      onMouseLeave={() => setActiveIndex(0)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setActiveIndex(0);
        }
      }}
      className="relative mt-3.5 flex flex-nowrap items-center justify-between gap-0.5 border-t border-white/10 pt-3 text-[10.5px]"
    >
      {/* Sliding bronze pill tracking cursor & keyboard focus */}
      {pillRect && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute z-0 rounded-full bg-[#D2AE85] shadow-[0_6px_18px_-6px_rgba(210,174,133,0.55)] transition-[left,top,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            left: pillRect.left,
            top: pillRect.top,
            width: pillRect.width,
            height: pillRect.height,
          }}
        />
      )}

      {project.liveUrl ? (
        <>
          <a
            ref={setItemRef(0)}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActiveIndex(0)}
            onFocus={() => setActiveIndex(0)}
            className={getItemClass(0)}
          >
            <span>{project.liveLabel || "Live Demo"}</span>
            <ArrowUpRight className="hidden h-2.5 w-2.5 min-[1160px]:inline" />
          </a>

          <button
            ref={setItemRef(1)}
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            onMouseEnter={() => setActiveIndex(1)}
            onFocus={() => setActiveIndex(1)}
            className={getItemClass(1)}
          >
            <span>Case Study</span>
          </button>

          <a
            ref={setItemRef(2)}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActiveIndex(2)}
            onFocus={() => setActiveIndex(2)}
            className={getItemClass(2)}
          >
            <Github className="hidden h-2.5 w-2.5 min-[1160px]:inline" />
            <span>Source Code</span>
          </a>
        </>
      ) : (
        <>
          <button
            ref={setItemRef(0)}
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            onMouseEnter={() => setActiveIndex(0)}
            onFocus={() => setActiveIndex(0)}
            className={getItemClass(0)}
          >
            <span>Case Study</span>
            <ArrowUpRight className="h-3 w-3" />
          </button>

          <a
            ref={setItemRef(1)}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setActiveIndex(1)}
            onFocus={() => setActiveIndex(1)}
            className={getItemClass(1)}
          >
            <Github className="h-3 w-3" />
            <span>Source Code</span>
          </a>
        </>
      )}
    </div>
  );
}

export function ProjectsSection({
  initialProjectSlug,
}: {
  initialProjectSlug?: string;
}) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(() =>
    initialProjectSlug ? getProjectBySlug(initialProjectSlug) : null
  );

  const openCaseStudy = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
    const targetUrl = `/projects/${project.slug}`;
    if (window.location.pathname !== targetUrl) {
      window.history.pushState({ projectSlug: project.slug }, "", targetUrl);
    }
  }, []);

  const closeCaseStudy = useCallback(() => {
    setSelectedProject(null);
    if (window.location.pathname.startsWith("/projects/")) {
      window.history.replaceState(null, "", "/projects");
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const path = window.location.pathname;
      if (path.startsWith("/projects/")) {
        const slug = path.slice("/projects/".length);
        setSelectedProject(getProjectBySlug(slug));
      } else {
        setSelectedProject(null);
      }
    };

    const onSectionChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail && detail !== "projects") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener("portfolio:section-change", onSectionChange);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("portfolio:section-change", onSectionChange);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCaseStudy();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject, closeCaseStudy]);

  return (
    <section
      id="projects"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--dark-band)] py-6 text-[var(--dark-text)] sm:py-8 lg:py-8"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-6 xl:px-10">
        {/* Subtle oversized background "Projects" watermark (Right-aligned) */}
        <span
          aria-hidden="true"
          data-watermark
          className="font-display pointer-events-none absolute -top-4 right-4 select-none text-[4.25rem] font-bold leading-none tracking-tight text-[#C49A6C]/[0.09] sm:-top-7 sm:right-[8%] sm:text-[6.25rem] lg:-top-9 lg:right-[10%] lg:text-[7.25rem]"
        >
          Projects
        </span>

        {/* Centered Editorial Header */}
        <div data-reveal className="relative z-10 mx-auto max-w-3xl text-center">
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
          className="mt-6 grid grid-cols-1 gap-4 min-[540px]:grid-cols-2 lg:mt-7 lg:grid-cols-4 lg:gap-3.5 xl:gap-4"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              data-stagger-item
              data-oled-card
              className="oled-glass-card group flex flex-col overflow-hidden rounded-2xl border text-[#FAF7F2] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C49A6C]/50 hover:shadow-[0_26px_54px_-18px_rgba(196,154,108,0.28)]"
            >
              {/* Interactive Artwork Showcase */}
              <button
                type="button"
                onClick={() => openCaseStudy(project)}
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
              <div className="flex flex-1 flex-col justify-between p-3.5 lg:p-3 xl:px-3.5 xl:py-4">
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

                {/* Card Footer Actions (Sliding Cursor-Tracking Pill) */}
                <ProjectActionBar
                  project={project}
                  onOpenCaseStudy={openCaseStudy}
                />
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
          onClick={closeCaseStudy}
        >
          <div
            className="oled-glass-card animate-modal-in max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border p-5 text-[#FAF7F2] shadow-2xl sm:p-8"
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
                onClick={closeCaseStudy}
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

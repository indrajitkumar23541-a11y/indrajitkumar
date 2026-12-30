"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Bot, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import {
  PORTFOLIO_SECTIONS,
  getActiveProgrammaticScrollLock,
  getPathForSection,
  getSectionIdFromPath,
  scrollToPortfolioSection,
  type PortfolioSectionId,
} from "@/lib/sectionNavigation";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const initialSection = getSectionIdFromPath(pathname) ?? "hero";
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<PortfolioSectionId>(initialSection);
  const [scrollProgress, setScrollProgress] = useState(0);
  const activeIdRef = useRef<PortfolioSectionId>(initialSection);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  useEffect(() => {
    const isCaseStudyRoute = pathname.startsWith("/projects/");
    const isPortfolioPage = getSectionIdFromPath(pathname) !== null;
    if (!isPortfolioPage && !isCaseStudyRoute) return;

    // Wait briefly when landing directly on /projects, /about, etc. so mount scroll settles first
    const allowUrlSyncAfter =
      initialSection !== "hero" && !isCaseStudyRoute ? performance.now() + 180 : 0;

    let rafId = 0;

    const computeScrollState = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, scrollY / maxScroll)));

      if (isCaseStudyRoute) {
        if (activeIdRef.current !== "projects") {
          activeIdRef.current = "projects";
          setActiveId("projects");
        }
        return;
      }

      if (performance.now() < allowUrlSyncAfter && scrollY < 40) {
        return;
      }

      const lockedId = getActiveProgrammaticScrollLock();
      if (lockedId) {
        if (activeIdRef.current !== lockedId) {
          activeIdRef.current = lockedId;
          setActiveId(lockedId);
        }
        return;
      }

      let nextId: PortfolioSectionId = "hero";
      if (scrollY >= 100) {
        const headerH = headerRef.current?.offsetHeight ?? 64;
        const probeY =
          scrollY + headerH + Math.min(140, Math.round(window.innerHeight * 0.22));
        for (let i = PORTFOLIO_SECTIONS.length - 1; i >= 0; i--) {
          const sectionId = PORTFOLIO_SECTIONS[i].id;
          const el = document.getElementById(sectionId);
          if (el) {
            const top = el.getBoundingClientRect().top + scrollY;
            if (probeY >= top) {
              nextId = sectionId;
              break;
            }
          }
        }
      }

      if (activeIdRef.current !== nextId) {
        activeIdRef.current = nextId;
        setActiveId(nextId);
      }

      const targetPath = getPathForSection(nextId);
      if (window.location.pathname !== targetPath || window.location.hash) {
        window.history.replaceState(null, "", targetPath);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(computeScrollState);
    };

    const onExternalSectionChange = (e: Event) => {
      const detail = (e as CustomEvent<PortfolioSectionId>).detail;
      if (detail) {
        activeIdRef.current = detail;
        setActiveId(detail);
      }
    };

    // Sync progress bar without clobbering deep-link initial URL
    const initTimer = setTimeout(
      computeScrollState,
      initialSection !== "hero" && !isCaseStudyRoute ? 200 : 0
    );
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("portfolio:section-change", onExternalSectionChange);

    return () => {
      clearTimeout(initTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener(
        "portfolio:section-change",
        onExternalSectionChange
      );
    };
  }, [pathname, initialSection]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: PortfolioSectionId
  ) => {
    setMenuOpen(false);
    if (pathname.startsWith("/projects/")) return;
    const isPortfolioPage = getSectionIdFromPath(pathname) !== null;
    if (!isPortfolioPage || !document.getElementById(id)) return;

    e.preventDefault();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior: ScrollBehavior = prefersReduced ? "auto" : "smooth";
    const headerHeight = headerRef.current?.offsetHeight ?? 64;

    scrollToPortfolioSection(id, behavior, headerHeight);
  };

  return (
    <>
      <header
        ref={headerRef}
        className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#0B0A09]/88 text-[var(--dark-text)] shadow-[inset_0_1px_0_rgba(255,245,232,0.08),0_12px_32px_-16px_rgba(0,0,0,0.75)] backdrop-blur-2xl"
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          <Link
            href="/"
            onClick={(e) => handleNavClick(e, "hero")}
            className="inline-flex min-w-0 items-center gap-2.5 focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C49A6C] sm:gap-3"
          >
            <span className="font-display shrink-0 text-xl font-medium tracking-tight text-[#C49A6C]">
              {SITE_CONFIG.shortMark}
            </span>
            <span className="truncate text-sm font-normal tracking-wide text-[#F4F0E9]">
              {SITE_CONFIG.name}
            </span>
          </Link>

          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary Navigation"
          >
            {PORTFOLIO_SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-1 text-sm font-semibold tracking-wide transition-colors focus:outline-none focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-[#C49A6C] ${
                    isActive
                      ? "text-[#F4F0E9]"
                      : "text-[#A6A098] hover:text-[#F4F0E9]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C49A6C]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle variant="dark" />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 lg:hidden ${
                menuOpen
                  ? "border-[#C49A6C]/60 bg-[#C49A6C]/15 text-[#D2AE85]"
                  : "border-white/15 bg-white/[0.04] text-[#F4F0E9] hover:border-[#C49A6C]/45"
              }`}
            >
              {/* Animated 3-line Hamburger morphing smoothly to X */}
              <span className="relative h-3.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 ease-out ${
                    menuOpen ? "top-[6px] rotate-45" : "top-0 rotate-0"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-[1.5px] rounded-full bg-current transition-all duration-200 ease-out ${
                    menuOpen ? "w-0 opacity-0" : "w-4 opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 block h-[1.5px] w-4 rounded-full bg-current transition-all duration-300 ease-out ${
                    menuOpen ? "top-[6px] -rotate-45" : "top-[12px] rotate-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Specular OLED Bronze Scroll-Progress Hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-white/[0.04]"
        >
          <div
            className="h-full bg-gradient-to-r from-[#C49A6C]/70 via-[#E7C8A0] to-[#C49A6C] shadow-[0_0_12px_rgba(226,191,147,0.75)] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>
      </header>

      {/* Fixed Overlay Backdrop (Zero Layout Shift on Page Below) */}
      <div
        aria-hidden="true"
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 top-16 z-40 bg-black/65 backdrop-blur-sm transition-all duration-300 lg:hidden ${
          menuOpen
            ? "visible pointer-events-auto opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* Floating Glassmorphic Mobile & Tablet Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!menuOpen}
        className={`fixed top-[4.5rem] right-3 left-3 z-50 max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-2xl border border-white/12 bg-[#161412]/96 p-4 text-[#F4F0E9] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:left-auto sm:w-80 lg:hidden ${
          menuOpen
            ? "visible pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "invisible pointer-events-none -translate-y-3 scale-[0.97] opacity-0"
        }`}
      >
        <div className="mb-2 flex items-center justify-between border-b border-white/10 px-2 pb-2.5">
          <span className="text-[11px] font-medium tracking-wider text-[#C49A6C]">
            Navigation
          </span>
          <span className="text-[11px] text-[#8E8880]">
            {SITE_CONFIG.shortLocation}
          </span>
        </div>

        <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
          {PORTFOLIO_SECTIONS.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.path}
                href={item.path}
                tabIndex={menuOpen ? undefined : -1}
                onClick={(e) => handleNavClick(e, item.id)}
                style={{
                  transitionDelay: menuOpen ? `${idx * 35}ms` : "0ms",
                }}
                className={`group flex min-h-[44px] items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition-all duration-300 ${
                  menuOpen
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-2 opacity-0"
                } ${
                  isActive
                    ? "bg-[#C49A6C]/14 text-[#D2AE85]"
                    : "text-[#EAE4DC] hover:bg-white/[0.05] hover:text-[#D2AE85]"
                }`}
              >
                <span className="flex items-center gap-3">
                  <span className="font-display text-xs font-medium text-[#8E8880] transition-colors group-hover:text-[#C49A6C]">
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                </span>
                <ArrowUpRight
                  className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                    isActive ? "text-[#C49A6C]" : "text-white/30"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
          <a
            href={SITE_CONFIG.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? undefined : -1}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#D2AE85] px-3 py-2 text-xs font-semibold text-[#141210] transition-colors hover:bg-[#DFC09C]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>View Resume</span>
          </a>

          <Link
            href="/chat"
            tabIndex={menuOpen ? undefined : -1}
            onClick={() => setMenuOpen(false)}
            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F4F0E9] transition-colors hover:border-[#C49A6C] hover:text-[#D2AE85]"
          >
            <Bot className="h-3.5 w-3.5 text-[#C49A6C]" />
            <span>IndraIntel</span>
          </Link>
        </div>
      </div>
    </>
  );
}

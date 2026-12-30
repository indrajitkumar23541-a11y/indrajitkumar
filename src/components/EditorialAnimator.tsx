"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  getSectionIdFromPath,
  isRouteSectionSlug,
} from "@/lib/sectionNavigation";

gsap.registerPlugin(ScrollTrigger);

export function EditorialAnimator({ children }: { children: React.ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !rootRef.current) return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const pathSection = getSectionIdFromPath(window.location.pathname);
    const hashSlug = window.location.hash.replace(/^#/, "");
    const initialDeepTarget =
      pathSection && pathSection !== "hero"
        ? pathSection
        : isRouteSectionSlug(hashSlug)
          ? hashSlug
          : null;

    const targetEl = initialDeepTarget
      ? document.getElementById(initialDeepTarget)
      : null;
    const expectedScrollTop = targetEl
      ? Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - 64)
      : window.scrollY;

    const ctx = gsap.context(() => {
      // Only animate hero entrance when landing directly on top of Home
      if (!initialDeepTarget && window.scrollY < 160) {
        gsap.from("[data-hero-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.5,
          stagger: 0.055,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        gsap.from("[data-hero-portrait]", {
          y: 14,
          scale: 0.98,
          opacity: 0,
          duration: 0.6,
          delay: 0.04,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });

        // Subtle signature stroke draw-in below portrait
        const sigStroke = rootRef.current?.querySelector<SVGPathElement>(
          "[data-signature-stroke]"
        );
        if (sigStroke) {
          gsap.fromTo(
            sigStroke,
            { strokeDashoffset: 130 },
            {
              strokeDashoffset: 0,
              duration: 0.85,
              delay: 0.48,
              ease: "power2.inOut",
              clearProps: "strokeDashoffset",
            }
          );
        }
      }

      // Ambient slow studio spotlight breathing behind hero portrait
      gsap.to("[data-hero-halo]", {
        scale: 1.045,
        opacity: 0.92,
        duration: 5.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const thresholdY =
        expectedScrollTop + window.innerHeight * 0.95 - window.scrollY;

      // Individual editorial block reveals
      const revealTargets = [
        ...gsap.utils.toArray<HTMLElement>("[data-reveal]"),
        ...gsap.utils.toArray<HTMLElement>("[data-project-visual]"),
      ];

      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < thresholdY) return;

        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        });
      });

      // Staggered card / skill / timeline / footer column groups
      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        "[data-stagger-group]"
      );

      staggerGroups.forEach((group) => {
        const rect = group.getBoundingClientRect();
        if (rect.top < thresholdY) return;

        const items = group.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (items.length === 0) return;

        gsap.from(items, {
          y: 16,
          opacity: 0,
          duration: 0.42,
          stagger: 0.045,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 94%",
            once: true,
          },
        });
      });

      // Vertical bronze timeline growth in Journey section
      const timelineLines = gsap.utils.toArray<HTMLElement>(
        "[data-timeline-line]"
      );
      timelineLines.forEach((line) => {
        const rect = line.getBoundingClientRect();
        if (rect.top < thresholdY) return;

        gsap.from(line, {
          scaleY: 0,
          transformOrigin: "top center",
          duration: 0.95,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: line,
            start: "top 88%",
            once: true,
          },
        });
      });

      // Subtle editorial watermark drift on desktop
      if (window.innerWidth >= 768) {
        gsap.utils.toArray<HTMLElement>("[data-watermark]").forEach((mark) => {
          gsap.fromTo(
            mark,
            { y: -14 },
            {
              y: 14,
              ease: "none",
              scrollTrigger: {
                trigger: mark.parentElement || mark,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.1,
              },
            }
          );
        });
      }

      ScrollTrigger.refresh();
    }, rootRef);

    // Delegated cursor-reactive OLED mirror sheen across [data-oled-card] elements
    const rootEl = rootRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let activeCard: HTMLElement | null = null;
    let rafId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-oled-card]"
      );

      if (activeCard && activeCard !== target) {
        activeCard.removeAttribute("data-spot-active");
      }

      if (!target) {
        activeCard = null;
        return;
      }

      activeCard = target;
      const clientX = e.clientX;
      const clientY = e.clientY;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--spot-x", `${clientX - rect.left}px`);
        target.style.setProperty("--spot-y", `${clientY - rect.top}px`);
        target.setAttribute("data-spot-active", "true");
      });
    };

    const handlePointerLeave = () => {
      cancelAnimationFrame(rafId);
      if (activeCard) {
        activeCard.removeAttribute("data-spot-active");
        activeCard = null;
      }
    };

    if (finePointer) {
      rootEl.addEventListener("pointermove", handlePointerMove, { passive: true });
      rootEl.addEventListener("pointerleave", handlePointerLeave);
    }

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
      if (finePointer) {
        rootEl.removeEventListener("pointermove", handlePointerMove);
        rootEl.removeEventListener("pointerleave", handlePointerLeave);
      }
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}

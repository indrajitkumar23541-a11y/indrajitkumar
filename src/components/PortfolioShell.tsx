"use client";

import { useEffect } from "react";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { EditorialAnimator } from "./EditorialAnimator";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { JourneySection } from "./JourneySection";
import { Navbar } from "./Navbar";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsSection } from "./SkillsSection";
import {
  isRouteSectionSlug,
  scrollToPortfolioSection,
  type PortfolioSectionId,
} from "@/lib/sectionNavigation";

export function PortfolioShell({
  initialSection = "hero",
  initialProjectSlug,
}: {
  initialSection?: PortfolioSectionId;
  initialProjectSlug?: string;
}) {
  useEffect(() => {
    // When landing directly on /projects/<slug>, scroll to #projects while keeping /projects/<slug> URL intact
    if (initialProjectSlug) {
      const frame = requestAnimationFrame(() => {
        const el = document.getElementById("projects");
        if (!el) return;
        const targetTop = Math.max(
          0,
          Math.round(el.getBoundingClientRect().top + window.scrollY - 64)
        );
        window.scrollTo({ top: targetTop, behavior: "auto" });
      });
      return () => cancelAnimationFrame(frame);
    }

    const hashSlug = window.location.hash.replace(/^#/, "");
    const targetSection: PortfolioSectionId | null =
      initialSection !== "hero"
        ? initialSection
        : isRouteSectionSlug(hashSlug)
          ? hashSlug
          : hashSlug === "hero"
            ? "hero"
            : null;

    if (!targetSection) return;

    if (targetSection === "hero") {
      if (window.location.hash) {
        window.history.replaceState(null, "", "/");
      }
      return;
    }

    const frame = requestAnimationFrame(() => {
      scrollToPortfolioSection(targetSection, "auto");
    });

    return () => cancelAnimationFrame(frame);
  }, [initialSection, initialProjectSlug]);

  return (
    <div className="min-h-screen bg-[var(--dark-band)] text-[var(--text-primary)]">
      <Navbar />

      <EditorialAnimator>
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection initialProjectSlug={initialProjectSlug} />
          <SkillsSection />
          <JourneySection />
          <ContactSection />
        </main>
      </EditorialAnimator>

      <Footer />
    </div>
  );
}

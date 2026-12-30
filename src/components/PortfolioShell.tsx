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
}: {
  initialSection?: PortfolioSectionId;
}) {
  useEffect(() => {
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
  }, [initialSection]);

  return (
    <div className="min-h-screen bg-[var(--dark-band)] text-[var(--text-primary)]">
      <Navbar />

      <EditorialAnimator>
        <main>
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SkillsSection />
          <JourneySection />
          <ContactSection />
        </main>
      </EditorialAnimator>

      <Footer />
    </div>
  );
}

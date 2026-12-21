import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { EditorialAnimator } from "@/components/EditorialAnimator";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { JourneySection } from "@/components/JourneySection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";

export default function HomePage() {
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

"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Briefcase, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/data/portfolio";
import { scrollToPortfolioSection } from "@/lib/sectionNavigation";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--dark-band)] text-[var(--dark-text)] md:items-end"
    >
      {/* Warm OLED bronze radial studio lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 56% 88% at 69% 46%, rgba(212, 170, 120, 0.34) 0%, rgba(132, 92, 54, 0.14) 44%, transparent 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(210, 174, 133, 0.25) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 pt-3 sm:px-8 sm:pt-6 md:px-10 lg:px-14 lg:pt-8 xl:pt-4">
        <div className="grid grid-cols-1 items-end gap-5 md:grid-cols-12 md:gap-4">
          {/* Portrait: Top on Phones (<768px), Right & Bottom-flush on Tablets & Desktops (768px+) */}
          <div className="order-1 flex justify-center self-end md:order-2 md:col-span-6 md:justify-end lg:col-span-6 lg:justify-center">
            <div
              data-hero-portrait
              className="relative flex w-full max-w-[245px] items-end justify-center min-[375px]:max-w-[280px] min-[414px]:max-w-[310px] sm:max-w-[350px] md:h-[min(calc(100dvh-6.5rem),540px)] md:w-auto md:max-w-full md:aspect-[1389/1287] lg:h-[calc(100dvh-6.5rem)] lg:max-h-[690px] lg:max-w-[660px] xl:max-w-[705px]"
            >
              {/* Warm studio spotlight behind cutout (subtle ring on md+, organic studio glow on mobile) */}
              <div
                aria-hidden="true"
                data-hero-halo
                className="pointer-events-none absolute top-0 left-1/2 aspect-square w-[95%] -translate-x-1/2 rounded-full border border-[#C49A6C]/15 md:top-auto md:bottom-10 md:w-[78%] md:border-[#C49A6C]/25"
                style={{
                  background:
                    "radial-gradient(circle at 50% 44%, rgba(196, 154, 108, 0.32) 0%, rgba(166, 124, 82, 0.12) 48%, transparent 74%)",
                }}
              />

              {/* Seamless cutout: organic elliptical studio fade on mobile, uncropped object-contain bottom-flush on tablet/desktop */}
              <div className="relative z-10 w-full md:h-full">
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt="Indrajit Kumar — Software Development Engineer"
                  width={1389}
                  height={1287}
                  priority
                  sizes="(max-width: 389px) 285px, (max-width: 639px) 360px, (max-width: 1023px) 440px, 705px"
                  className="block h-auto w-full object-contain object-bottom brightness-[0.97] contrast-[1.03] saturate-[0.95] [mask-image:radial-gradient(ellipse_50%_66%_at_50%_34%,#000000_58%,rgba(0,0,0,0.65)_75%,rgba(0,0,0,0.18)_89%,transparent_99%)] md:h-full md:object-contain md:object-bottom md:[mask-image:none]"
                />
                {/* Bottom floor grounding only on tablet/desktop where portrait sits flush at section bottom */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-14 bg-gradient-to-t from-[var(--dark-band)]/65 via-[var(--dark-band)]/20 to-transparent md:block"
                />
              </div>

              {/* Cursive watermark signature beside right shoulder/halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 right-3 z-20 flex -rotate-12 flex-col items-center sm:bottom-14 sm:right-2 md:bottom-14 md:right-0 lg:bottom-20 lg:right-3"
              >
                <span className="font-script text-lg text-[#DFCDBA]/85 min-[375px]:text-xl sm:text-2xl lg:text-[1.75rem]">
                  {SITE_CONFIG.name}
                </span>
                <svg
                  viewBox="0 0 120 12"
                  className="-mt-1 w-16 text-[#C49A6C]/70 sm:w-20 lg:w-24"
                  fill="none"
                >
                  <path
                    data-signature-stroke
                    d="M4 9 C38 3, 78 3, 116 7"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeDasharray="130"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Copy & CTAs: Below Portrait on Phones (<768px), Left Column on Tablets & Desktops (768px+) */}
          <div className="order-2 pb-8 text-center md:order-1 md:col-span-6 md:self-center md:py-10 md:text-left lg:col-span-6 lg:-translate-y-4 lg:py-12">
            <div
              data-hero-reveal
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md sm:mb-5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-medium">{SITE_CONFIG.role}</span>
            </div>

            <h1
              data-hero-reveal
              className="font-display text-[clamp(1.9rem,8vw,4.35rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#FAF7F2] md:text-[clamp(2.25rem,4.3vw,4.35rem)]"
            >
              Engineering Ideas
              <br />
              Into{" "}
              <span className="bg-gradient-to-r from-[#DFBF96] via-[#EBD0AC] to-[#C49A6C] bg-clip-text text-transparent drop-shadow-[0_0_24px_rgba(210,174,133,0.28)]">
                Intelligent
              </span>
              <br />
              Experiences.
            </h1>

            <p
              data-hero-reveal
              className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#B9B2A9] sm:mt-5 sm:text-base md:mx-0"
            >
              {SITE_CONFIG.supportingCopy}
            </p>

            {/* Primary Pill CTAs */}
            <div
              data-hero-reveal
              className="mt-6 flex flex-col items-stretch gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3.5 md:justify-start"
            >
              <Link
                href="/projects"
                onClick={(e) => {
                  e.preventDefault();
                  const prefersReduced = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches;
                  scrollToPortfolioSection(
                    "projects",
                    prefersReduced ? "auto" : "smooth"
                  );
                }}
                className="oled-bronze-btn group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-[#141210] transition-all duration-300 hover:-translate-y-0.5 sm:w-auto sm:text-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6 py-3 text-xs font-medium text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/70 hover:bg-white/[0.08] hover:text-[#DFC09C] sm:w-auto sm:text-sm"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            {/* Metadata row */}
            <div
              data-hero-reveal
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-[#A6A098] sm:mt-7 md:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>{SITE_CONFIG.shortLocation}</span>
              </span>
              <span aria-hidden="true" className="hidden text-white/25 sm:inline">
                |
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>{SITE_CONFIG.availability}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

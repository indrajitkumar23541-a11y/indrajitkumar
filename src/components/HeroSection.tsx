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
      className="relative flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--dark-band)] text-[var(--dark-text)] lg:landscape:min-h-[calc(100dvh-4rem)] lg:landscape:items-end"
    >
      {/* Warm OLED bronze radial studio lighting — stacked center glow for phones & ALL portrait tablets, side-by-side glow for landscape tablets/laptops/desktops */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 lg:landscape:hidden"
        style={{
          background:
            "radial-gradient(ellipse 82% 52% at 50% 28%, rgba(212, 170, 120, 0.30) 0%, rgba(132, 92, 54, 0.13) 48%, transparent 78%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden lg:landscape:block"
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

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-3 pb-5 sm:px-8 sm:pt-5 sm:pb-6 md:px-10 md:py-6 lg:portrait:py-10 lg:landscape:px-12 lg:landscape:pt-6 lg:landscape:pb-0 xl:landscape:max-w-[1520px] xl:landscape:px-14 xl:landscape:pt-4 2xl:landscape:max-w-[1620px]">
        <div className="grid grid-cols-1 items-center gap-3 sm:gap-4 md:gap-5 lg:portrait:gap-8 lg:landscape:grid-cols-12 lg:landscape:items-end lg:landscape:gap-6">
          {/* Portrait: Slightly more compact so text & CTAs take editorial priority while keeping halo dead-center */}
          <div className="order-1 flex justify-center self-center lg:landscape:order-2 lg:landscape:col-span-6 lg:landscape:min-w-0 lg:landscape:justify-center lg:landscape:self-end xl:landscape:justify-end">
            <div
              data-hero-portrait
              className="relative flex w-full max-w-[clamp(225px,38svh,296px)] items-end justify-center min-[390px]:max-w-[clamp(260px,41svh,338px)] min-[430px]:max-w-[clamp(280px,43svh,362px)] sm:max-w-[clamp(260px,38svh,362px)] md:max-w-[clamp(215px,32svh,328px)] lg:portrait:max-w-[clamp(260px,36svh,430px)] lg:landscape:max-w-[min(calc((100dvh-5.5rem)*0.96),560px)] xl:landscape:max-w-[min(calc((100dvh-5.25rem)*0.94),740px)] 2xl:landscape:max-w-[min(calc((100dvh-5.25rem)*0.94),800px)]"
            >
              {/* Static flex wrapper centers halo dead-on across ALL widths/resizes — GSAP animates only inner scale/opacity with zero translate conflict */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center lg:landscape:items-end lg:landscape:pb-7 xl:landscape:pb-9"
              >
                <div
                  data-hero-halo
                  className="aspect-square w-[86%] rounded-full border border-[#C49A6C]/22 lg:landscape:w-[78%] lg:landscape:border-[#C49A6C]/25"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 44%, rgba(196, 154, 108, 0.30) 0%, rgba(166, 124, 82, 0.11) 48%, transparent 74%)",
                  }}
                />
              </div>

              {/* Seamless cutout: pure feathered elliptical mask on phones & portrait tablets, crisp bottom-flush on landscape desktops */}
              <div className="relative z-10 w-full">
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt="Indrajit Kumar — Software Development Engineer"
                  width={1389}
                  height={1287}
                  priority
                  sizes="(max-width: 389px) 300px, (max-width: 639px) 368px, (max-width: 1023px) 340px, (max-width: 1279px) 520px, 800px"
                  className="block h-auto w-full object-contain object-bottom brightness-[0.98] contrast-[1.03] saturate-[0.95] [mask-image:radial-gradient(ellipse_48%_56%_at_50%_40%,#000000_50%,rgba(0,0,0,0.62)_70%,rgba(0,0,0,0.14)_86%,transparent_97%)] lg:landscape:[mask-image:linear-gradient(to_top,rgba(0,0,0,0.92)_0%,#000000_12%,#000000_100%)]"
                />
                {/* Soft bottom dissolve only on landscape desktop so shoulders sit naturally flush at section edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-16 bg-gradient-to-t from-[var(--dark-band)]/60 via-[var(--dark-band)]/18 to-transparent lg:landscape:block"
                />
              </div>

              {/* Cursive signature cleanly bounded inside visible portrait frame on every device */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-3 z-20 flex -rotate-12 flex-col items-center min-[390px]:right-2.5 min-[390px]:bottom-4 sm:right-3 sm:bottom-6 md:right-4 md:bottom-7 lg:portrait:right-5 lg:portrait:bottom-10 lg:landscape:right-3 lg:landscape:bottom-7 xl:landscape:right-5 xl:landscape:bottom-14"
              >
                <span className="font-script text-[15px] text-[#DFCDBA]/88 min-[390px]:text-[16px] sm:text-lg md:text-xl lg:portrait:text-[1.6rem] lg:landscape:text-[1.35rem] xl:landscape:text-[1.65rem]">
                  {SITE_CONFIG.name}
                </span>
                <svg
                  viewBox="0 0 120 12"
                  className="-mt-1 w-12 text-[#C49A6C]/70 sm:w-16 lg:portrait:w-20 lg:landscape:w-20 xl:landscape:w-24"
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

          {/* Copy & CTAs: Bold Enlarged Editorial Typography — Balanced Center Stack (<1024px & Portrait Tablets), Spacious Left Column (Landscape 1024px+) */}
          <div className="order-2 text-center lg:landscape:order-1 lg:landscape:col-span-6 lg:landscape:-translate-y-4 lg:landscape:self-center lg:landscape:py-12 lg:landscape:text-left xl:landscape:-translate-y-6">
            <div
              data-hero-reveal
              className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4.5 py-2 text-[13px] text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md sm:mb-4 sm:px-5 sm:text-[14.5px] lg:portrait:mb-5 lg:portrait:px-5 lg:portrait:py-2.5 lg:portrait:text-base lg:landscape:mb-4 lg:landscape:px-4.5 lg:landscape:py-2 lg:landscape:text-[14.5px]"
            >
              <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400 sm:h-2.5 sm:w-2.5" />
              </span>
              <span className="font-medium">{SITE_CONFIG.role}</span>
            </div>

            <h1
              data-hero-reveal
              className="font-display text-[clamp(2.3rem,9.2vw,3.45rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#FAF7F2] sm:text-[clamp(2.85rem,6vw,3.75rem)] md:text-[clamp(3.15rem,5.4vw,4rem)] lg:portrait:text-[5.05rem] lg:landscape:text-[clamp(3.15rem,4.35vw,4.65rem)] xl:landscape:text-[clamp(3.85rem,4.6vw,5.35rem)]"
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
              className="mx-auto mt-3.5 max-w-[34ch] text-balance text-[15.5px] leading-[1.58] text-[#B9B2A9] sm:mt-4 sm:max-w-lg sm:text-[17px] md:text-[18px] lg:portrait:mt-5 lg:portrait:max-w-xl lg:portrait:text-[1.3rem] lg:landscape:mx-0 lg:landscape:mt-4.5 lg:landscape:max-w-[34rem] lg:landscape:text-[18px] lg:landscape:leading-relaxed xl:landscape:max-w-[38rem] xl:landscape:text-[20px]"
            >
              {SITE_CONFIG.supportingCopy}
            </p>

            {/* Refined Compact Side-by-Side CTAs on Phones 340px+, Split Windows, Tablets & Desktops */}
            <div
              data-hero-reveal
              className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4 lg:portrait:mt-8 lg:portrait:gap-4 lg:landscape:mt-7 lg:landscape:justify-start"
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
                className="oled-bronze-btn group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6.5 py-3 text-[14.5px] font-semibold text-[#141210] transition-all duration-300 hover:-translate-y-0.5 sm:min-h-[52px] sm:px-7.5 sm:text-[16px] lg:portrait:min-h-[58px] lg:portrait:px-9 lg:portrait:text-[17px] lg:landscape:min-h-[54px] lg:landscape:px-8 lg:landscape:text-[16.5px]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
              </Link>

              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-6.5 py-3 text-[14.5px] font-medium text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/70 hover:bg-white/[0.08] hover:text-[#DFC09C] sm:min-h-[52px] sm:px-7.5 sm:text-[16px] lg:portrait:min-h-[58px] lg:portrait:px-9 lg:portrait:text-[17px] lg:landscape:min-h-[54px] lg:landscape:px-8 lg:landscape:text-[16.5px]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-5 sm:w-5" />
              </a>
            </div>

            {/* Metadata row */}
            <div
              data-hero-reveal
              className="mt-4.5 flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-[13.5px] text-[#A6A098] sm:mt-5 sm:gap-x-4 sm:text-[14.5px] lg:portrait:mt-7 lg:portrait:text-[16px] lg:landscape:mt-6 lg:landscape:justify-start lg:landscape:text-[15px] xl:landscape:text-[15.5px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C49A6C] sm:h-[18px] sm:w-[18px]" />
                <span>{SITE_CONFIG.shortLocation}</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="h-4 w-4 text-[#C49A6C] sm:h-[18px] sm:w-[18px]" />
                <span>{SITE_CONFIG.availability}</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

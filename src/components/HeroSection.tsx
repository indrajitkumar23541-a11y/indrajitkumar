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

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 pt-5 pb-7 sm:px-8 sm:pt-7 sm:pb-9 md:px-10 md:py-10 lg:portrait:py-12 lg:landscape:px-12 lg:landscape:pt-6 lg:landscape:pb-0 xl:landscape:max-w-[1520px] xl:landscape:px-14 xl:landscape:pt-4 2xl:landscape:max-w-[1620px]">
        <div className="grid grid-cols-1 items-center gap-4 sm:gap-6 md:gap-7 lg:portrait:gap-9 lg:landscape:grid-cols-12 lg:landscape:items-end lg:landscape:gap-6">
          {/* Portrait: Centered Seamless Studio Framing (Phones + ALL Portrait Tablets), Bottom-Flush Right Filling Desktop Height Cleanly */}
          <div className="order-1 flex justify-center self-center lg:landscape:order-2 lg:landscape:col-span-6 lg:landscape:min-w-0 lg:landscape:justify-center lg:landscape:self-end xl:landscape:col-span-7 xl:landscape:justify-end">
            <div
              data-hero-portrait
              className="relative flex w-full max-w-[232px] items-end justify-center min-[360px]:max-w-[252px] min-[390px]:max-w-[274px] min-[430px]:max-w-[296px] sm:max-w-[330px] md:max-w-[388px] lg:portrait:max-w-[490px] lg:landscape:max-w-[min(calc((100dvh-5.5rem)*1.079),640px)] xl:landscape:max-w-[min(calc((100dvh-5.25rem)*1.079),880px)] 2xl:landscape:max-w-[min(calc((100dvh-5.25rem)*1.079),960px)]"
            >
              {/* Balanced studio spotlight halo behind cutout */}
              <div
                aria-hidden="true"
                data-hero-halo
                className="pointer-events-none absolute inset-x-0 top-1/2 mx-auto aspect-square w-[86%] -translate-y-1/2 rounded-full border border-[#C49A6C]/20 lg:landscape:inset-x-auto lg:landscape:top-auto lg:landscape:bottom-8 lg:landscape:left-1/2 lg:landscape:w-[78%] lg:landscape:-translate-x-1/2 lg:landscape:translate-y-0 lg:landscape:border-[#C49A6C]/25 xl:landscape:bottom-10"
                style={{
                  background:
                    "radial-gradient(circle at 50% 44%, rgba(196, 154, 108, 0.30) 0%, rgba(166, 124, 82, 0.11) 48%, transparent 74%)",
                }}
              />

              {/* Seamless cutout: pure feathered elliptical mask on phones & portrait tablets, crisp bottom-flush on landscape desktops */}
              <div className="relative z-10 w-full">
                <Image
                  src={SITE_CONFIG.portraitPath}
                  alt="Indrajit Kumar — Software Development Engineer"
                  width={1389}
                  height={1287}
                  priority
                  sizes="(max-width: 389px) 256px, (max-width: 639px) 335px, (max-width: 1023px) 400px, (max-width: 1279px) 560px, 960px"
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
                className="pointer-events-none absolute right-2 bottom-4 z-20 flex -rotate-12 flex-col items-center min-[390px]:right-2.5 min-[390px]:bottom-5 sm:right-3 sm:bottom-7 md:right-4 md:bottom-9 lg:portrait:right-6 lg:portrait:bottom-11 lg:landscape:right-3 lg:landscape:bottom-8 xl:landscape:right-5 xl:landscape:bottom-16"
              >
                <span className="font-script text-[16px] text-[#DFCDBA]/88 min-[390px]:text-lg sm:text-xl md:text-2xl lg:portrait:text-[1.75rem] lg:landscape:text-[1.45rem] xl:landscape:text-[1.75rem]">
                  {SITE_CONFIG.name}
                </span>
                <svg
                  viewBox="0 0 120 12"
                  className="-mt-1 w-14 text-[#C49A6C]/70 sm:w-20 lg:portrait:w-24 lg:landscape:w-20 xl:landscape:w-24"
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

          {/* Copy & CTAs: Tightly Balanced Center Stack (Phones + ALL Portrait Tablets), Left Editorial Column (Landscape 1024px+) */}
          <div className="order-2 text-center lg:landscape:order-1 lg:landscape:col-span-6 lg:landscape:-translate-y-4 lg:landscape:self-center lg:landscape:py-12 lg:landscape:text-left xl:landscape:col-span-5 xl:landscape:-translate-y-6">
            <div
              data-hero-reveal
              className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[11.5px] text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md sm:mb-4 sm:text-xs lg:portrait:mb-5 lg:portrait:px-4 lg:portrait:py-2 lg:portrait:text-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-medium">{SITE_CONFIG.role}</span>
            </div>

            <h1
              data-hero-reveal
              className="font-display text-[clamp(2rem,8.4vw,3.15rem)] font-semibold leading-[1.06] tracking-[-0.028em] text-[#FAF7F2] sm:text-[3.25rem] md:text-[3.6rem] lg:portrait:text-[4.35rem] lg:landscape:text-[clamp(2.8rem,3.8vw,4.15rem)] xl:landscape:text-[clamp(3rem,3.75vw,4.35rem)]"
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
              className="mx-auto mt-3.5 max-w-[34ch] text-balance text-[13.5px] leading-[1.65] text-[#B9B2A9] sm:mt-4 sm:max-w-md sm:text-[15.5px] md:max-w-lg md:text-[16.5px] lg:portrait:mt-5 lg:portrait:max-w-xl lg:portrait:text-[1.12rem] lg:landscape:mx-0 lg:landscape:max-w-md lg:landscape:text-base lg:landscape:leading-relaxed"
            >
              {SITE_CONFIG.supportingCopy}
            </p>

            {/* Refined Compact Side-by-Side CTAs on Phones 340px+, Tablets & Desktops */}
            <div
              data-hero-reveal
              className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-7 sm:gap-3.5 lg:portrait:mt-8 lg:portrait:gap-4 lg:landscape:justify-start"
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
                className="oled-bronze-btn group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold text-[#141210] transition-all duration-300 hover:-translate-y-0.5 sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm lg:portrait:min-h-[50px] lg:portrait:px-7 lg:portrait:text-[15px]"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4" />
              </Link>

              <a
                href={SITE_CONFIG.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 text-xs font-medium text-[#FAF7F2] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/70 hover:bg-white/[0.08] hover:text-[#DFC09C] sm:min-h-[44px] sm:gap-2 sm:px-6 sm:py-3 sm:text-sm lg:portrait:min-h-[50px] lg:portrait:px-7 lg:portrait:text-[15px]"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-4 sm:w-4" />
              </a>
            </div>

            {/* Metadata row */}
            <div
              data-hero-reveal
              className="mt-5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-[11.5px] text-[#A6A098] sm:mt-6 sm:gap-x-4 sm:text-xs lg:portrait:mt-7 lg:portrait:text-sm lg:landscape:justify-start"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>{SITE_CONFIG.shortLocation}</span>
              </span>
              <span aria-hidden="true" className="text-white/25">
                •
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

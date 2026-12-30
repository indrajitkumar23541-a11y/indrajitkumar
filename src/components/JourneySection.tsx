import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION_DATA, SITE_CONFIG } from "@/data/portfolio";

export function JourneySection() {
  return (
    <section
      id="education"
      className="relative flex min-h-[calc(100dvh-4rem)] scroll-mt-16 items-center overflow-hidden bg-[var(--dark-band)] py-8 text-[var(--dark-text)] sm:py-12 lg:py-10"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 sm:px-8 xl:px-14">
        {/* Subtle oversized background "Education" watermark */}
        <span
          aria-hidden="true"
          data-watermark
          className="font-display pointer-events-none absolute -top-6 left-4 select-none text-[4rem] font-bold leading-none tracking-tight text-[#C49A6C]/[0.09] sm:-top-10 sm:left-[10%] sm:text-[6rem] lg:-top-12 lg:left-[12%] lg:text-[7.25rem]"
        >
          Education
        </span>

        <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Education & Coursework */}
          <div className="lg:col-span-6" data-reveal>
            <p className="text-xs font-medium tracking-wider text-[#C49A6C]">
              04 · Education &amp; Journey
            </p>
            <h2 className="font-display mt-2 text-2xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F0E9] sm:text-3xl lg:text-[2.35rem]">
              My Academic Journey.
            </h2>

            <div
              data-oled-card
              className="oled-glass-card mt-6 overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/40 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#C49A6C]">
                  <GraduationCap className="h-4 w-4" />
                  <span>{EDUCATION_DATA.period}</span>
                </span>
                <span className="font-mono-tech text-[11px] text-[#A6A098]">
                  {EDUCATION_DATA.location}
                </span>
              </div>

              <h3 className="font-display mt-4 text-lg font-semibold text-[#F4F0E9] sm:text-xl">
                {EDUCATION_DATA.institution}
              </h3>
              <p className="mt-1 text-sm text-[#D6CFC5]">
                {EDUCATION_DATA.degree}
              </p>

              <div className="mt-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-wider text-[#A6A098]">
                  Relevant Coursework
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {EDUCATION_DATA.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-xs text-[#E5DFD6]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-white/10 pt-4">
                <a
                  href={SITE_CONFIG.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#D2AE85] underline-offset-4 transition-colors hover:text-[#DFC09C] hover:underline"
                >
                  <span>View Official Resume PDF</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Vertical Bronze Timeline & Verified Certifications */}
          <div className="lg:col-span-6" data-reveal>
            <div
              data-oled-card
              className="oled-glass-card overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#C49A6C]/40 sm:p-8"
            >
              <div className="mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                <Award className="h-4 w-4 text-[#C49A6C]" />
                <span className="font-mono-tech text-xs uppercase tracking-wider text-[#C49A6C]">
                  Milestones &amp; Verified Certifications
                </span>
              </div>

              <div data-stagger-group className="relative space-y-6 pl-6">
                <span
                  aria-hidden="true"
                  data-timeline-line
                  className="absolute top-2 bottom-2 left-0 w-px bg-gradient-to-b from-[#C49A6C] via-[#C49A6C]/50 to-[#C49A6C]/15"
                />

                <div data-stagger-item className="group relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#C49A6C] transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(196,154,108,0.8)]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-base font-semibold text-[#F4F0E9]">
                      {EDUCATION_DATA.degree}
                    </h3>
                    <span className="font-mono-tech text-[11px] text-[#C49A6C]">
                      2023 – 2027
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#A6A098]">
                    {EDUCATION_DATA.institution}, {EDUCATION_DATA.location}
                  </p>
                </div>

                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title} data-stagger-item className="group relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#C49A6C] transition-transform duration-300 group-hover:scale-125 group-hover:shadow-[0_0_12px_rgba(196,154,108,0.8)]"
                    />
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display break-words text-base font-semibold text-[#F4F0E9]">
                        {cert.title}
                      </h3>
                      <span className="font-mono-tech text-[11px] text-[#C49A6C]">
                        {cert.date}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#A6A098]">
                      {cert.issuer}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

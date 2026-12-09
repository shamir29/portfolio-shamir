import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { JOURNEY_CONTENT, PORTFOLIO_PROFILE } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';

gsap.registerPlugin(ScrollTrigger);

interface JourneyChapterProps {
  reducedMotion: boolean;
}

export function JourneyChapter({ reducedMotion }: JourneyChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-journey-reveal]', {
        opacity: 0,
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-01"
      ref={sectionRef}
      aria-label="Chapter 01: My Journey"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="01"
          label="My Journey"
          title="Engineering with clarity, discipline, and intent."
          description={`${PORTFOLIO_PROFILE.legalName} — based in ${PORTFOLIO_PROFILE.location}, building full-stack software and applied AI systems.`}
          reducedMotion={reducedMotion}
        />

        {/* Concise editorial bio + education & internship rounded panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left: Perspective & Academic Base */}
          <div
            data-journey-reveal
            className="lg:col-span-5 burgundy-surface-warm rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-7"
          >
            <div>
              <p className="font-mono-tabular text-xs font-semibold tracking-[0.14em] text-[#E8CCA0] mb-3">
                Perspective
              </p>
              <p className="text-base sm:text-[17px] font-medium leading-[1.68] text-[#F6EEDF]">
                {JOURNEY_CONTENT.lead}
              </p>
            </div>

            <div className="pt-5 border-t border-[#F6EEDF]/14 space-y-3 text-sm">
              <div>
                <p className="font-semibold text-[#F6EEDF]">
                  Sri Eshwar College of Engineering
                </p>
                <p className="text-xs text-[#DECDBB]">
                  B.E. · 2024–2028 ·{' '}
                  <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                    7.45 CGPA
                  </span>
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#F6EEDF]">
                  Natchimthu Polytechnic College
                </p>
                <p className="text-xs text-[#DECDBB]">
                  Engineering Diploma · 2022–2025 ·{' '}
                  <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                    76.7%
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right: Industry Internships */}
          <div
            data-journey-reveal
            className="lg:col-span-7 burgundy-surface rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#F6EEDF]/14">
              <h3 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[0.02em] text-[#F6EEDF]">
                Industry Internships
              </h3>
              <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0]">
                2024 — 2025
              </span>
            </div>

            <div className="divide-y divide-[#F6EEDF]/12">
              {JOURNEY_CONTENT.internships.map((internship) => (
                <div
                  key={`${internship.company}-${internship.period}`}
                  className="py-5 first:pt-6 last:pb-0"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                    <h4 className="font-display text-2xl sm:text-[1.65rem] font-bold tracking-[0.02em] text-[#F6EEDF]">
                      {internship.role}
                    </h4>
                    <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0]">
                      {internship.period}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-[#D96B84] mb-3">
                    {internship.company}
                  </p>
                  <ul className="space-y-2">
                    {internship.highlights.slice(0, 2).map((point) => (
                      <li
                        key={point}
                        className="text-sm leading-[1.66] text-[#DECDBB] flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-[2px] w-3 rounded-full bg-gradient-to-r from-[#F6EEDF] to-[#E8CCA0] shrink-0"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

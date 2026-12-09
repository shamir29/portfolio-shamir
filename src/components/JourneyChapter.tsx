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
        y: 26,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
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
      className="relative py-24 sm:py-32 lg:py-36 bg-[#E6E9F0]/95"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="01"
          label="My Journey"
          title="Engineering with clarity, discipline, and intent."
          description={`${PORTFOLIO_PROFILE.legalName} — based in ${PORTFOLIO_PROFILE.location}, building full-stack software and applied AI systems from first principles.`}
          reducedMotion={reducedMotion}
          tone="light"
        />

        {/* Editorial statement lead */}
        <div
          data-journey-reveal
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 lg:mb-20"
        >
          <div className="lg:col-span-4">
            <p className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[#4E5666]">
              Foundation &amp; Perspective
            </p>
            <p className="mt-3 text-sm font-semibold text-[#090B10]">
              Sri Eshwar College of Engineering · B.E. (2024–2028)
            </p>
            <p className="mt-1 text-sm text-[#424957]">
              Natchimthu Polytechnic College · Diploma (2022–2025)
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-display text-xl sm:text-2xl lg:text-[1.72rem] font-bold leading-[1.4] tracking-[-0.02em] text-[#090B10] max-w-[46ch]">
              {JOURNEY_CONTENT.lead}
            </p>
          </div>
        </div>

        {/* Four narrative pillars — crisp architectural hairline grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#090B10]/14">
          {JOURNEY_CONTENT.pillars.map((pillar, idx) => (
            <article
              key={pillar.index}
              data-journey-reveal
              className={`py-9 sm:py-11 border-b border-[#090B10]/14 ${
                idx % 2 === 0
                  ? 'md:pr-10 lg:pr-14 md:border-r md:border-[#090B10]/14'
                  : 'md:pl-10 lg:pl-14'
              }`}
            >
              <span className="font-mono-tabular text-xs font-bold text-[#586070] block mb-4">
                {pillar.index}.
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#090B10] mb-3.5">
                {pillar.title}
              </h3>
              <p className="text-[15px] leading-[1.74] text-[#3F4654] max-w-[54ch]">
                {pillar.body}
              </p>
            </article>
          ))}
        </div>

        {/* High-Contrast Deep Obsidian Industry Internships Monolith */}
        <div
          data-journey-reveal
          className="mt-20 lg:mt-24 bg-[#0B0D13] text-[#F6F8FB] border border-[#C8D0DE]/22 silver-glow-strong p-7 sm:p-10 lg:p-12"
        >
          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#F6F8FB]">
              Industry Internships
            </h3>
            <span className="font-mono-tabular text-xs font-semibold text-[#A2ABB9]">
              2024 — 2025 · Hands-On Production Training
            </span>
          </div>

          <div className="divide-y divide-[#C8D0DE]/14 border-y border-[#C8D0DE]/14">
            {JOURNEY_CONTENT.internships.map((internship) => (
              <div
                key={`${internship.company}-${internship.period}`}
                className="py-8 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono-tabular text-xs font-semibold text-[#C8D0DE] block mb-2">
                    {internship.period}
                  </span>
                  <h4 className="font-display text-xl font-extrabold text-[#F6F8FB]">
                    {internship.role}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-[#9CA5B7]">
                    {internship.company}
                  </p>
                </div>

                <ul className="lg:col-span-8 space-y-3">
                  {internship.highlights.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-[1.72] text-[#D4DAE5] flex items-start gap-3"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-[2px] w-3.5 bg-[#C8D0DE] shadow-[0_0_8px_rgba(220,228,242,0.65)] shrink-0"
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
    </section>
  );
}

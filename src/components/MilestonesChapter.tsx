import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { MILESTONES, PORTFOLIO_PROFILE } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';

gsap.registerPlugin(ScrollTrigger);

interface MilestonesChapterProps {
  reducedMotion: boolean;
}

export function MilestonesChapter({ reducedMotion }: MilestonesChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (lineFillRef.current) {
        gsap.fromTo(
          lineFillRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-timeline-container]',
              start: 'top 72%',
              end: 'bottom 78%',
              scrub: true,
            },
          }
        );
      }

      const entries = gsap.utils.toArray<HTMLElement>('[data-milestone-entry]');
      entries.forEach((entry) => {
        gsap.from(entry, {
          opacity: 0,
          y: 22,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: entry,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-05"
      ref={sectionRef}
      aria-label="Chapter 05: Milestones"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#D9DFE9]/95 border-t border-[#090B10]/14"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="05"
          label="Milestones"
          title="Education, certifications, and verified coding progress."
          description="A chronological record of academic standing, industry internships, technical credentials, and consistent algorithmic discipline."
          reducedMotion={reducedMotion}
          tone="light"
        />

        {/* High-Contrast Deep Obsidian Quantitative Proof Monolith */}
        <div className="grid grid-cols-2 lg:grid-cols-4 bg-[#0B0D13] text-[#F6F8FB] border border-[#C8D0DE]/22 silver-glow-strong mb-16 lg:mb-20">
          <div className="py-7 sm:py-9 px-5 sm:px-7 border-b lg:border-b-0 border-r border-[#C8D0DE]/14">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6F8FB]">
              {PORTFOLIO_PROFILE.codingStats.totalSolved}
            </p>
            <p className="mt-1.5 text-xs text-[#9CA5B7]">
              Problems Solved (LeetCode &amp; SkillRack)
            </p>
          </div>

          <div className="py-7 sm:py-9 px-5 sm:px-7 border-b lg:border-b-0 lg:border-r border-[#C8D0DE]/14">
            <a
              href={PORTFOLIO_PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6F8FB] inline-flex items-center gap-1.5">
                <span>{PORTFOLIO_PROFILE.codingStats.leetcodeSolved}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8D0DE] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </p>
              <p className="mt-1.5 text-xs text-[#9CA5B7] group-hover:text-white transition-colors">
                LeetCode Profile · shamir0829
              </p>
            </a>
          </div>

          <div className="py-7 sm:py-9 px-5 sm:px-7 border-r border-[#C8D0DE]/14">
            <a
              href={PORTFOLIO_PROFILE.links.skillrack}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6F8FB] inline-flex items-center gap-1.5">
                <span>{PORTFOLIO_PROFILE.codingStats.skillrackSolved}</span>
                <ArrowUpRight className="w-4 h-4 text-[#C8D0DE] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </p>
              <p className="mt-1.5 text-xs text-[#9CA5B7] group-hover:text-white transition-colors">
                SkillRack Verified Profile
              </p>
            </a>
          </div>

          <div className="py-7 sm:py-9 px-5 sm:px-7">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6F8FB]">
              7.45
            </p>
            <p className="mt-1.5 text-xs text-[#9CA5B7]">
              CGPA · Sri Eshwar College of Engineering
            </p>
          </div>
        </div>

        {/* Scroll-driven vertical timeline */}
        <div data-timeline-container className="relative pl-7 sm:pl-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute left-1.5 sm:left-2 top-2 bottom-2 w-px bg-[#090B10]/18"
          />
          {/* Scroll-animated jet-obsidian & silver glow timeline beam */}
          <div
            ref={lineFillRef}
            aria-hidden="true"
            className="absolute left-1.5 sm:left-2 top-2 bottom-2 w-[2px] bg-[#0B0D13] shadow-[0_0_12px_rgba(148,158,176,0.75)] origin-top"
            style={reducedMotion ? { transform: 'scaleY(1)' } : undefined}
          />

          <div className="divide-y divide-[#090B10]/14">
            {MILESTONES.map((item) => (
              <article
                key={item.id}
                data-milestone-entry
                className="relative py-8 sm:py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
              >
                {/* Architectural tick on timeline rail */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] sm:-left-[35px] top-10 first:top-4 w-2.5 h-2.5 bg-[#0B0D13] border-2 border-[#D9DFE9] shadow-[0_0_8px_rgba(9,11,16,0.35)]"
                />

                <div className="lg:col-span-3">
                  <span className="font-mono-tabular text-xs font-bold text-[#090B10] block">
                    {item.period}
                  </span>
                  <span className="mt-1 text-xs font-semibold text-[#586070] block">
                    {item.category}
                  </span>
                </div>

                <div className="lg:col-span-7">
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#090B10]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#2E3440]">{item.organization}</p>
                  <p className="mt-3 text-[15px] leading-[1.72] text-[#3F4654] max-w-[56ch]">
                    {item.detail}
                  </p>
                  {item.link && (
                    <a
                      href={item.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#090B10] hover:text-[#424957] underline underline-offset-4 decoration-[#090B10]/45 hover:decoration-[#090B10] transition-colors"
                    >
                      <span>{item.link.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="lg:col-span-2 lg:text-right">
                  {item.metric && (
                    <span className="font-mono-tabular text-sm font-bold text-[#090B10]">
                      {item.metric}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

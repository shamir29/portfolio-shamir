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

  const credentialMilestones = MILESTONES.filter(
    (m) => m.category === 'Education' || m.category === 'Certification'
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-milestone-card]', {
        opacity: 0,
        y: 20,
        duration: 0.7,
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
      id="chapter-05"
      ref={sectionRef}
      aria-label="Chapter 05: Milestones"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="05"
          label="Milestones"
          title="Verified coding progress, credentials, and education."
          description="Consistent algorithmic discipline backed by academic foundations and industry certifications."
          reducedMotion={reducedMotion}
        />

        {/* Warm Cream-Highlighted 4-Metric Rounded Proof Strip */}
        <div
          data-milestone-card
          className="burgundy-surface-warm rounded-2xl grid grid-cols-2 lg:grid-cols-4 overflow-hidden mb-10"
        >
          <div className="p-6 sm:p-7 border-b lg:border-b-0 border-r border-[#F6EEDF]/14">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6EEDF]">
              {PORTFOLIO_PROFILE.codingStats.totalSolved}
            </p>
            <p className="mt-1.5 text-xs text-[#DECDBB]">
              Total Problems Solved
            </p>
          </div>

          <div className="p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#F6EEDF]/14">
            <a
              href={PORTFOLIO_PROFILE.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#E8CCA0] inline-flex items-center gap-1.5">
                <span>{PORTFOLIO_PROFILE.codingStats.leetcodeSolved}</span>
                <ArrowUpRight className="w-4 h-4 text-[#F6EEDF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </p>
              <p className="mt-1.5 text-xs text-[#DECDBB] group-hover:text-[#F6EEDF] transition-colors">
                LeetCode · shamir0829
              </p>
            </a>
          </div>

          <div className="p-6 sm:p-7 border-r border-[#F6EEDF]/14">
            <a
              href={PORTFOLIO_PROFILE.links.skillrack}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#E8CCA0] inline-flex items-center gap-1.5">
                <span>{PORTFOLIO_PROFILE.codingStats.skillrackSolved}</span>
                <ArrowUpRight className="w-4 h-4 text-[#F6EEDF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </p>
              <p className="mt-1.5 text-xs text-[#DECDBB] group-hover:text-[#F6EEDF] transition-colors">
                SkillRack Verified Profile
              </p>
            </a>
          </div>

          <div className="p-6 sm:p-7">
            <p className="font-mono-tabular text-2xl sm:text-3xl font-bold text-[#F6EEDF]">
              7.45
            </p>
            <p className="mt-1.5 text-xs text-[#DECDBB]">
              CGPA · Sri Eshwar College
            </p>
          </div>
        </div>

        {/* Streamlined Education & Certifications Rounded Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {credentialMilestones.map((item) => (
            <article
              key={item.id}
              data-milestone-card
              className="burgundy-surface rounded-2xl p-6 flex flex-col justify-between gap-4 transition-colors duration-200 hover:border-[#F6EEDF]/32"
            >
              <div>
                <div className="flex items-center justify-between gap-3 text-xs mb-3">
                  <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                    {item.period}
                  </span>
                  <span className="font-semibold text-[#D96B84]">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold tracking-[0.02em] text-[#F6EEDF]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#DECDBB]">
                  {item.organization}
                </p>
              </div>

              {item.metric && (
                <div className="pt-3 border-t border-[#F6EEDF]/14">
                  <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0]">
                    {item.metric}
                  </span>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

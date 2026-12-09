import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASPIRATIONS } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';

gsap.registerPlugin(ScrollTrigger);

interface WhatsNextChapterProps {
  reducedMotion: boolean;
}

export function WhatsNextChapter({ reducedMotion }: WhatsNextChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-next-item]', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.1,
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
      id="chapter-06"
      ref={sectionRef}
      aria-label="Chapter 06: What's Next"
      className="relative py-16 sm:py-20 lg:py-24 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="06"
          label="What's Next"
          title="Building toward resilient AI systems and production scale."
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
          {ASPIRATIONS.map((item) => (
            <article
              key={item.index}
              data-next-item
              className="burgundy-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-[#F6EEDF]/32"
            >
              <div>
                <span className="font-mono-tabular text-xs font-semibold tracking-[0.1em] text-[#E8CCA0] block mb-2.5">
                  Horizon {item.index}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.8rem] font-extrabold tracking-[0.02em] text-[#F6EEDF] balance">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#DECDBB]">
                  {item.description}
                </p>
              </div>

              <p className="pt-4 border-t border-[#F6EEDF]/14 font-mono-tabular text-[11px] font-medium text-[#E8CCA0]">
                {item.technologies.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

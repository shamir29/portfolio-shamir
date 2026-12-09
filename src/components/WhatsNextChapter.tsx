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
        y: 24,
        duration: 0.75,
        stagger: 0.12,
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
      id="chapter-06"
      ref={sectionRef}
      aria-label="Chapter 06: What's Next"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#E5E8EF]/95 border-t border-[#090B10]/14"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="06"
          label="What's Next"
          title="Building toward resilient AI systems and production scale."
          description="The next chapters of this journey focus on deeper system architecture, reliable AI engineering, and contributing to teams building durable software."
          reducedMotion={reducedMotion}
          tone="light"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-[#090B10]/14">
          {ASPIRATIONS.map((item, idx) => (
            <article
              key={item.index}
              data-next-item
              className={`py-10 sm:py-12 border-b border-[#090B10]/14 flex flex-col justify-between ${
                idx < ASPIRATIONS.length - 1
                  ? 'lg:border-r lg:border-[#090B10]/14 lg:pr-10'
                  : ''
              } ${idx > 0 ? 'lg:pl-10' : ''}`}
            >
              <div>
                <span className="font-mono-tabular text-xs font-bold tracking-[0.1em] text-[#4E5666] block mb-5">
                  Horizon {item.index}
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#090B10] balance">
                  {item.title}
                </h3>
                <p className="mt-4 text-[15px] leading-[1.74] text-[#3F4654]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#090B10]/14">
                <p className="text-xs font-semibold text-[#1D222D]">
                  {item.technologies.map((tech, techIdx) => (
                    <span key={tech}>
                      {tech}
                      {techIdx < item.technologies.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[#8E97A8]">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

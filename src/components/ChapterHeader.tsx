import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ChapterHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  reducedMotion?: boolean;
  tone?: 'light' | 'dark';
}

export function ChapterHeader({
  index,
  label,
  title,
  description,
  reducedMotion = false,
  tone = 'light',
}: ChapterHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const isDark = tone === 'dark';

  useEffect(() => {
    const el = headerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
        },
      });

      tl.from('[data-ch-meta]', {
        opacity: 0,
        y: 12,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-ch-title]',
          {
            opacity: 0,
            yPercent: 105,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.35'
        )
        .from(
          '[data-ch-desc]',
          {
            opacity: 0,
            y: 16,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        )
        .from(
          '[data-ch-rule]',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.9,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.5'
        );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={headerRef} className="mb-12 lg:mb-16">
      <div data-ch-meta className="flex items-center gap-4 mb-5">
        <span
          className={`font-mono-tabular text-xs font-semibold tracking-[0.16em] ${
            isDark ? 'text-[#C8D0DE]' : 'text-[#4E5666]'
          }`}
        >
          Chapter {index}
        </span>
        <span
          aria-hidden="true"
          className={`h-[2px] w-12 ${
            isDark
              ? 'bg-[#C8D0DE] shadow-[0_0_14px_rgba(220,228,242,0.75)]'
              : 'bg-[#090B10] shadow-[0_0_12px_rgba(148,158,176,0.85)]'
          }`}
        />
        <span
          className={`text-xs font-semibold tracking-[0.06em] ${
            isDark ? 'text-[#9CA5B7]' : 'text-[#242934]'
          }`}
        >
          {label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
        <div className="lg:col-span-7 overflow-hidden">
          <h2
            data-ch-title
            className={`font-display text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold tracking-[-0.032em] leading-[1.04] balance ${
              isDark ? 'text-[#F6F8FB]' : 'text-[#090B10]'
            }`}
          >
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p
              data-ch-desc
              className={`text-[15px] leading-[1.72] max-w-[52ch] ${
                isDark ? 'text-[#A2ABB9]' : 'text-[#424957]'
              }`}
            >
              {description}
            </p>
          </div>
        )}
      </div>

      <div
        data-ch-rule
        aria-hidden="true"
        className={`mt-10 h-px w-full ${isDark ? 'silver-rule-dark' : 'silver-rule'}`}
      />
    </div>
  );
}

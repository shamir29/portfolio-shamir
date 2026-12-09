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
}

export function ChapterHeader({
  index,
  label,
  title,
  description,
  reducedMotion = false,
}: ChapterHeaderProps) {
  const headerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true,
        },
      });

      tl.from('[data-ch-meta]', {
        opacity: 0,
        y: 12,
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      })
        .from(
          '[data-ch-title]',
          {
            opacity: 0,
            yPercent: 100,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.32'
        )
        .from(
          '[data-ch-desc]',
          {
            opacity: 0,
            y: 14,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        )
        .from(
          '[data-ch-rule]',
          {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '-=0.45'
        );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div ref={headerRef} className="mb-10 lg:mb-12">
      <div data-ch-meta className="flex items-center gap-3.5 mb-3.5">
        <span className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#E8CCA0]">
          Chapter {index}
        </span>
        <span
          aria-hidden="true"
          className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#F6EEDF] to-[#D96B84]"
        />
        <span className="text-xs font-medium tracking-[0.06em] text-[#DECDBB]">
          {label}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-end">
        <div className="lg:col-span-7 overflow-hidden">
          <h2
            data-ch-title
            className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-[0.015em] leading-[0.98] text-[#F6EEDF] balance"
          >
            {title}
          </h2>
        </div>
        {description && (
          <div className="lg:col-span-5">
            <p
              data-ch-desc
              className="text-[15px] leading-[1.68] text-[#DECDBB] max-w-[48ch]"
            >
              {description}
            </p>
          </div>
        )}
      </div>

      <div
        data-ch-rule
        aria-hidden="true"
        className="mt-7 h-px w-full burgundy-cream-rule"
      />
    </div>
  );
}

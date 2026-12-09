import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight, Download } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { MagneticWrap } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface HeroIntroProps {
  reducedMotion: boolean;
  forceSkip: boolean;
  onIntroComplete: () => void;
  onExploreWork: () => void;
}

export function HeroIntro({
  reducedMotion,
  forceSkip,
  onIntroComplete,
  onExploreWork,
}: HeroIntroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const lightRingRef = useRef<HTMLDivElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const [portraitError, setPortraitError] = useState(false);
  const [isIntroPlaying, setIsIntroPlaying] = useState(!reducedMotion && !forceSkip);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (reducedMotion || forceSkip) {
        gsap.set(curtainRef.current, { opacity: 0, pointerEvents: 'none' });
        gsap.set(portraitImgRef.current, { opacity: 1, scale: 1 });
        gsap.set('[data-hero-reveal]', { opacity: 1, y: 0, scaleX: 1 });
        setIsIntroPlaying(false);
        onIntroComplete();
        return;
      }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          setIsIntroPlaying(false);
          onIntroComplete();
        },
      });

      timelineRef.current = tl;

      gsap.set(curtainRef.current, { opacity: 1 });
      gsap.set(portraitImgRef.current, { opacity: 0, scale: 1.045 });
      gsap.set('[data-hero-reveal="name"]', { opacity: 0, y: 40 });
      gsap.set('[data-hero-reveal="role"]', { opacity: 0, y: 14 });
      gsap.set('[data-hero-reveal="rule"]', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('[data-hero-reveal="statement"]', { opacity: 0, y: 18 });
      gsap.set('[data-hero-reveal="support"]', { opacity: 0, y: 14 });
      gsap.set('[data-hero-reveal="actions"]', { opacity: 0, y: 14 });
      gsap.set('[data-hero-reveal="scroll"]', { opacity: 0, y: 10 });

      tl.to(curtainRef.current, {
        opacity: 0,
        duration: 0.65,
        ease: 'power2.inOut',
        onComplete: () => {
          if (curtainRef.current) {
            curtainRef.current.style.pointerEvents = 'none';
          }
        },
      })
        .to(
          portraitImgRef.current,
          {
            opacity: 1,
            scale: 1,
            duration: 1.25,
            ease: 'power2.out',
          },
          0.14
        )
        .to(
          '[data-hero-reveal="name"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.09,
          },
          0.52
        )
        .to(
          '[data-hero-reveal="role"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          0.9
        )
        .to(
          '[data-hero-reveal="rule"]',
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power3.out',
          },
          1.06
        )
        .to(
          '[data-hero-reveal="statement"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          1.18
        )
        .to(
          '[data-hero-reveal="support"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          1.4
        )
        .to(
          '[data-hero-reveal="actions"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
          },
          1.58
        )
        .to(
          '[data-hero-reveal="scroll"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
          },
          1.78
        );

      if (portraitWrapRef.current) {
        gsap.to(portraitWrapRef.current, {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (lightRingRef.current) {
        gsap.to(lightRingRef.current, {
          yPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => {
      timelineRef.current = null;
      ctx.revert();
    };
  }, [reducedMotion, forceSkip, onIntroComplete]);

  const handleSkipIntro = () => {
    if (timelineRef.current) {
      timelineRef.current.progress(1);
    }
    if (curtainRef.current) {
      curtainRef.current.style.opacity = '0';
      curtainRef.current.style.pointerEvents = 'none';
    }
    setIsIntroPlaying(false);
    onIntroComplete();
  };

  return (
    <section
      id="chapter-00"
      ref={sectionRef}
      aria-label="Chapter 00: Introduction"
      className="relative min-h-[100svh] w-full overflow-hidden bg-transparent flex flex-col justify-between"
    >
      {/* Opening deep burgundy curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 bg-[#2B0812]"
      />

      {/* Skip Intro control */}
      {isIntroPlaying && (
        <button
          type="button"
          onClick={handleSkipIntro}
          className="apple-glass-secondary no-print fixed bottom-5 left-5 sm:bottom-7 sm:left-8 z-50 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium tracking-[0.03em] cursor-pointer"
        >
          Skip Intro
        </button>
      )}

      {/* Main full-screen editorial composition */}
      <div className="relative z-10 mx-auto flex-1 w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6 pt-22 lg:pt-16 pb-6 px-5 sm:px-8 lg:px-12">
        {/* Left high-contrast Thunder + Open Sauce editorial column */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center relative z-20">
          <div
            data-hero-reveal="role"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#DECDBB] mb-5"
          >
            <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
              Chapter 00
            </span>
            <span aria-hidden="true" className="text-[#D96B84]">·</span>
            <span className="text-[#F6EEDF]">{PORTFOLIO_PROFILE.concept}</span>
            <span aria-hidden="true" className="text-[#D96B84]">·</span>
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>

          <div className="overflow-hidden">
            <h1 className="font-display text-[4.4rem] sm:text-[5.8rem] lg:text-[7rem] font-extrabold tracking-[0.02em] leading-[0.88] text-[#F6EEDF] balance">
              <span data-hero-reveal="name" className="block">
                Mohamed
              </span>
              <span
                data-hero-reveal="name"
                className="block bg-gradient-to-r from-[#F6EEDF] via-[#E8CCA0] to-[#DECDBB] bg-clip-text text-transparent"
              >
                Shamir
              </span>
            </h1>
          </div>

          <p
            data-hero-reveal="role"
            className="mt-5 font-mono-tabular text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#E8CCA0]"
          >
            AI Full Stack Developer
          </p>

          <div
            data-hero-reveal="rule"
            aria-hidden="true"
            className="my-6 h-[2px] w-28 rounded-full bg-gradient-to-r from-[#F6EEDF] via-[#E8CCA0] to-transparent"
          />

          <p
            data-hero-reveal="statement"
            className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.06] tracking-[0.015em] text-[#F6EEDF] max-w-[30ch] balance"
          >
            {PORTFOLIO_PROFILE.heroStatementLine1}
            <br />
            <span className="text-[#E8CCA0]">{PORTFOLIO_PROFILE.heroStatementLine2}</span>
          </p>

          <p
            data-hero-reveal="support"
            className="mt-4 text-[15px] leading-[1.72] text-[#DECDBB] max-w-[46ch]"
          >
            {PORTFOLIO_PROFILE.supportingText}
          </p>

          <div
            data-hero-reveal="actions"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap disabled={reducedMotion}>
              <button
                type="button"
                onClick={onExploreWork}
                className="apple-glass-primary group inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 rounded-full text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-[#E8CCA0] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticWrap>

            <MagneticWrap disabled={reducedMotion}>
              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="apple-glass-secondary inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 rounded-full text-sm font-medium whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#E8CCA0]" />
                <span>Download Resume</span>
              </a>
            </MagneticWrap>
          </div>
        </div>

        {/* Right borderless seamlessly blended deep-burgundy studio portrait */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-end justify-center lg:justify-end">
          {/* Subtle matching deep-burgundy & soft cream studio backlight */}
          <div
            ref={lightRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 inset-y-4 rounded-full blur-[96px] opacity-85"
            style={{
              background:
                'radial-gradient(circle at 50% 44%, rgba(102, 20, 44, 0.42) 0%, rgba(43, 8, 18, 0.25) 52%, transparent 76%)',
            }}
          />

          <div
            ref={portraitWrapRef}
            className="relative z-10 w-full max-w-[480px] lg:max-w-[520px] aspect-[3/4] rounded-3xl overflow-hidden border border-[#F6EEDF]/18 shadow-[0_28px_64px_-20px_rgba(12,2,5,0.82)] will-change-transform"
          >
            {!portraitError ? (
              <>
                <img
                  ref={portraitImgRef}
                  src={PORTFOLIO_PROFILE.portraitPath}
                  alt="Standing studio portrait of Mohamed Shamir, AI Full Stack Developer"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitError(true)}
                  className="w-full h-full object-cover object-[50%_10%] opacity-100 will-change-transform select-none"
                />
                {/* Soft bottom burgundy fade to integrate smoothly into the hero */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#2B0812]/80 via-[#2B0812]/25 to-transparent"
                />
              </>
            ) : (
              <div className="w-full h-full burgundy-surface flex items-center justify-center">
                <span className="font-display text-3xl font-bold text-[#F6EEDF]">
                  {PORTFOLIO_PROFILE.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Rounded satin burgundy-cream credential bar */}
      <div
        data-hero-reveal="scroll"
        className="relative z-20 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 pb-6"
      >
        <div className="burgundy-surface-warm rounded-2xl px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#DECDBB]">
            <span className="font-mono-tabular font-semibold text-[#F6EEDF]">
              {PORTFOLIO_PROFILE.codingStats.totalSolved} Problems Solved
            </span>
            <span aria-hidden="true" className="text-[#D96B84]">·</span>
            <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
              {PORTFOLIO_PROFILE.codingStats.leetcodeSolved} LeetCode
            </span>
            <span aria-hidden="true" className="text-[#D96B84]">·</span>
            <span className="text-[#DECDBB]">6 Full-Stack &amp; AI Builds</span>
          </div>

          <a
            href="#chapter-01"
            onClick={(e) => {
              e.preventDefault();
              const target = document.getElementById('chapter-01');
              target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
            }}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#F6EEDF] hover:text-[#E8CCA0] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Begin Chapter 01</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#E8CCA0] transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

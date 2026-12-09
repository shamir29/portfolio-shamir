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
      gsap.set('[data-hero-reveal="name"]', { opacity: 0, y: 44 });
      gsap.set('[data-hero-reveal="role"]', { opacity: 0, y: 16 });
      gsap.set('[data-hero-reveal="rule"]', { scaleX: 0, transformOrigin: 'left center' });
      gsap.set('[data-hero-reveal="statement"]', { opacity: 0, y: 20 });
      gsap.set('[data-hero-reveal="support"]', { opacity: 0, y: 14 });
      gsap.set('[data-hero-reveal="actions"]', { opacity: 0, y: 14 });
      gsap.set('[data-hero-reveal="scroll"]', { opacity: 0, y: 10 });

      tl.to(curtainRef.current, {
        opacity: 0,
        duration: 0.72,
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
            duration: 1.35,
            ease: 'power2.out',
          },
          0.16
        )
        .to(
          '[data-hero-reveal="name"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
          },
          0.62
        )
        .to(
          '[data-hero-reveal="role"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
          },
          1.02
        )
        .to(
          '[data-hero-reveal="rule"]',
          {
            scaleX: 1,
            duration: 0.8,
            ease: 'power3.out',
          },
          1.18
        )
        .to(
          '[data-hero-reveal="statement"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
          },
          1.32
        )
        .to(
          '[data-hero-reveal="support"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
          },
          1.56
        )
        .to(
          '[data-hero-reveal="actions"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
          },
          1.78
        )
        .to(
          '[data-hero-reveal="scroll"]',
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
          },
          2.02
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
      {/* Opening deep-obsidian-to-platinum cinema fade curtain */}
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 bg-[#0B0D13]"
      />

      {/* Skip Intro control */}
      {isIntroPlaying && (
        <button
          type="button"
          onClick={handleSkipIntro}
          className="no-print fixed bottom-5 left-5 sm:bottom-7 sm:left-8 z-50 min-h-[42px] px-4 py-2 bg-[#0B0D13] border border-[#C8D0DE]/45 text-xs font-semibold tracking-[0.04em] text-[#F4F6FA] hover:bg-[#191E29] silver-glow transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      )}

      {/* Main full-screen editorial composition */}
      <div className="relative z-10 mx-auto flex-1 w-full max-w-[1360px] grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6 pt-22 lg:pt-16 pb-6 px-5 sm:px-8 lg:px-12">
        {/* Left high-contrast editorial identity column */}
        <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col justify-center relative z-20">
          <div
            data-hero-reveal="role"
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#4E5666] mb-6"
          >
            <span className="font-mono-tabular text-[#090B10]">
              Chapter 00
            </span>
            <span aria-hidden="true" className="text-[#8E97A8]">·</span>
            <span className="text-[#232834]">{PORTFOLIO_PROFILE.concept}</span>
            <span aria-hidden="true" className="text-[#8E97A8]">·</span>
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>

          <div className="overflow-hidden">
            <h1 className="font-display text-[3.25rem] sm:text-6xl lg:text-[5.2rem] font-black tracking-[-0.04em] leading-[0.95] text-[#090B10] balance">
              <span data-hero-reveal="name" className="block">
                Mohamed
              </span>
              <span
                data-hero-reveal="name"
                className="block text-[#5A6374]"
              >
                Shamir
              </span>
            </h1>
          </div>

          <p
            data-hero-reveal="role"
            className="mt-5 font-mono-tabular text-xs sm:text-sm font-bold tracking-[0.18em] text-[#1D222D]"
          >
            AI Full Stack Developer
          </p>

          <div
            data-hero-reveal="rule"
            aria-hidden="true"
            className="my-7 h-[2px] w-28 bg-[#090B10] shadow-[0_0_16px_rgba(164,174,192,0.95)]"
          />

          <p
            data-hero-reveal="statement"
            className="font-display text-xl sm:text-2xl lg:text-[1.82rem] font-extrabold leading-[1.28] tracking-[-0.022em] text-[#090B10] max-w-[34ch] balance"
          >
            {PORTFOLIO_PROFILE.heroStatementLine1}
            <br />
            <span className="text-[#3C4352]">{PORTFOLIO_PROFILE.heroStatementLine2}</span>
          </p>

          <p
            data-hero-reveal="support"
            className="mt-5 text-[15px] leading-[1.74] text-[#424957] max-w-[48ch]"
          >
            {PORTFOLIO_PROFILE.supportingText}
          </p>

          <div
            data-hero-reveal="actions"
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticWrap disabled={reducedMotion}>
              <button
                type="button"
                onClick={onExploreWork}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 text-sm font-semibold text-[#F6F8FB] bg-[#0B0D13] hover:bg-[#191E2A] border border-[#C8D0DE]/35 silver-glow-strong transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 text-[#C8D0DE] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </MagneticWrap>

            <MagneticWrap disabled={reducedMotion}>
              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-6 py-3 text-sm font-semibold text-[#090B10] border border-[#090B10]/25 bg-[#EFF2F6]/85 hover:bg-[#F7F9FC] hover:border-[#090B10]/60 silver-glow transition-all duration-200 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-[#343A47]" />
                <span>Download Resume</span>
              </a>
            </MagneticWrap>
          </div>
        </div>

        {/* Right borderless seamlessly blended studio portrait — zero rectangular box, 100% crisp subject opacity */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative flex items-end justify-center lg:justify-end">
          {/* Pure luminous silver rim halo behind portrait silhouette */}
          <div
            ref={lightRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 inset-y-8 rounded-full blur-[78px] opacity-95"
            style={{
              background:
                'radial-gradient(circle at 52% 42%, rgba(255, 255, 255, 0.92) 0%, rgba(196, 204, 218, 0.58) 48%, transparent 74%)',
            }}
          />

          <div
            ref={portraitWrapRef}
            className="portrait-seamless-blend relative z-10 w-full max-w-[540px] lg:max-w-[580px] aspect-[3/4] will-change-transform"
          >
            {!portraitError ? (
              <img
                ref={portraitImgRef}
                src={PORTFOLIO_PROFILE.portraitPath}
                alt="Standing studio portrait of Mohamed Shamir, AI Full Stack Developer"
                referrerPolicy="no-referrer"
                onError={() => setPortraitError(true)}
                className="w-full h-full object-cover object-[50%_12%] opacity-100 contrast-[1.04] will-change-transform select-none"
              />
            ) : (
              <div className="w-full h-full bg-[#D8DEE8] flex items-center justify-center">
                <span className="font-display text-2xl font-bold text-[#343A47]">
                  {PORTFOLIO_PROFILE.name}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* High-contrast Obsidian Architectural Credential Bar anchoring bottom of Hero */}
      <div
        data-hero-reveal="scroll"
        className="relative z-20 w-full bg-[#0B0D13] border-t border-[#C8D0DE]/20 text-[#F4F6FA]"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12 py-4 flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#A2ABB9]">
            <span className="font-mono-tabular font-semibold text-[#F6F8FB]">
              430+ Problems Solved
            </span>
            <span aria-hidden="true" className="text-[#565F70]">·</span>
            <span className="text-[#D4DAE5]">6 Full-Stack &amp; AI Builds</span>
            <span aria-hidden="true" className="text-[#565F70] hidden sm:inline">·</span>
            <span className="hidden sm:inline text-[#A2ABB9]">
              Sri Eshwar College of Engineering
            </span>
          </div>

          <a
            href="#chapter-01"
            onClick={(e) => {
              e.preventDefault();
              const target = document.getElementById('chapter-01');
              target?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
            }}
            className="group inline-flex items-center gap-2 text-xs font-semibold text-[#F6F8FB] hover:text-[#C8D0DE] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Begin Chapter 01</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#C8D0DE] transition-transform duration-200 group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';
import { MagneticWrap } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ContactChapterProps {
  reducedMotion: boolean;
  onOpenRecruiterView: () => void;
  onScrollTop: () => void;
}

export function ContactChapter({
  reducedMotion,
  onOpenRecruiterView,
  onScrollTop,
}: ContactChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-closing-reveal]', {
        opacity: 0,
        y: 28,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 74%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      window.setTimeout(() => {
        setCopiedField((current) => (current === field ? null : current));
      }, 2200);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <footer
      id="chapter-07"
      ref={sectionRef}
      aria-label="Chapter 07: Contact"
      className="relative pt-28 sm:pt-36 lg:pt-44 pb-16 bg-[#0A0C11] text-[#F6F8FB] border-t border-[#C8D0DE]/16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Closing chapter label */}
        <div data-closing-reveal className="flex items-center gap-4 mb-8">
          <span className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#C8D0DE]">
            Chapter 07
          </span>
          <span
            aria-hidden="true"
            className="h-[2px] w-12 bg-[#D4DAE5] shadow-[0_0_14px_rgba(226,232,244,0.8)]"
          />
          <span className="text-xs font-semibold tracking-[0.06em] text-[#9CA5B7]">
            Closing Scene · Contact
          </span>
        </div>

        {/* Monumental cinema closing statement */}
        <div data-closing-reveal className="max-w-4xl">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[4.25rem] font-black tracking-[-0.036em] leading-[1.01] text-[#F6F8FB] balance">
            Let&apos;s build something{' '}
            <span className="text-[#9EA8BA]">enduring together.</span>
          </h2>
          <p className="mt-6 text-base sm:text-lg leading-[1.72] text-[#A2ABB9] max-w-[54ch]">
            {PORTFOLIO_PROFILE.closingStatement}
          </p>
        </div>

        {/* Direct contact & primary downloads */}
        <div
          data-closing-reveal
          className="mt-14 pt-12 border-t border-[#C8D0DE]/14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          {/* Email & Phone */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#8E97A8] mb-2">
                Direct Email
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-[#F6F8FB] hover:text-[#C8D0DE] transition-colors inline-flex items-center gap-2.5 break-all"
                >
                  <Mail className="w-5 h-5 text-[#9CA5B7] shrink-0" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 bg-[#131720] border border-[#C8D0DE]/22 hover:border-[#F6F8FB]/55 text-xs font-medium text-[#D4DAE5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#8E97A8] mb-2">
                Phone · {PORTFOLIO_PROFILE.location}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`tel:${PORTFOLIO_PROFILE.phoneRaw}`}
                  className="font-mono-tabular text-base sm:text-lg font-medium text-[#D4DAE5] hover:text-white transition-colors inline-flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#9CA5B7]" />
                  <span>{PORTFOLIO_PROFILE.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PORTFOLIO_PROFILE.phoneRaw, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 bg-[#131720] border border-[#C8D0DE]/22 hover:border-[#F6F8FB]/55 text-xs font-medium text-[#D4DAE5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-4">
              <MagneticWrap disabled={reducedMotion}>
                <a
                  href={PORTFOLIO_PROFILE.resumePdfPath}
                  download={PORTFOLIO_PROFILE.resumeFileName}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[50px] px-7 py-3 text-sm font-bold text-[#090B10] bg-[#F4F6FA] hover:bg-[#DCE2EC] silver-glow-dark-strong transition-all whitespace-nowrap shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume</span>
                </a>
              </MagneticWrap>

              <MagneticWrap disabled={reducedMotion}>
                <button
                  type="button"
                  onClick={onOpenRecruiterView}
                  className="inline-flex items-center justify-center min-h-[50px] px-6 py-3 text-sm font-semibold text-[#F6F8FB] bg-[#131720] border border-[#C8D0DE]/28 hover:border-[#F6F8FB]/65 silver-glow-dark transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open Recruiter View
                </button>
              </MagneticWrap>
            </div>
          </div>

          {/* Verified External Profiles */}
          <div className="lg:col-span-6">
            <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#8E97A8] mb-4">
              Profiles &amp; Code
            </p>
            <div className="divide-y divide-[#C8D0DE]/14 border-y border-[#C8D0DE]/14">
              {[
                {
                  name: 'LinkedIn',
                  handle: 'mohamed-shamir-a2725b2a5',
                  href: PORTFOLIO_PROFILE.links.linkedin,
                },
                {
                  name: 'GitHub',
                  handle: 'github.com/shamir29',
                  href: PORTFOLIO_PROFILE.links.github,
                },
                {
                  name: 'LeetCode',
                  handle: '70+ Problems Solved · shamir0829',
                  href: PORTFOLIO_PROFILE.links.leetcode,
                },
                {
                  name: 'SkillRack',
                  handle: '368+ Problems Solved · Verified Profile',
                  href: PORTFOLIO_PROFILE.links.skillrack,
                },
              ].map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group py-4 px-2 flex items-center justify-between gap-4 hover:bg-white/[0.03] transition-colors"
                >
                  <div>
                    <span className="font-display text-lg font-extrabold text-[#F6F8FB] group-hover:text-white block">
                      {profile.name}
                    </span>
                    <span className="text-xs text-[#9CA5B7]">{profile.handle}</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#C8D0DE] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet closing colophon */}
        <div className="mt-20 pt-8 border-t border-[#C8D0DE]/14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8E97A8]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#F6F8FB] font-semibold">{PORTFOLIO_PROFILE.legalName}</span>
            <span aria-hidden="true" className="text-[#565F70]">·</span>
            <span>{PORTFOLIO_PROFILE.concept}</span>
            <span aria-hidden="true" className="text-[#565F70]">·</span>
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4DAE5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Return to Chapter 00</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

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
        y: 22,
        duration: 0.75,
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
      className="relative pt-16 sm:pt-24 lg:pt-28 pb-14 bg-gradient-to-b from-transparent via-[#250710]/65 to-[#1D050C] text-[#F6EEDF]"
    >
      {/* Soft warm burgundy aura seamlessly blending Chapter 07 into the page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-80"
        style={{
          background:
            'radial-gradient(ellipse 68% 75% at 50% 18%, rgba(124, 26, 54, 0.28) 0%, rgba(232, 204, 160, 0.06) 45%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Closing chapter label */}
        <div data-closing-reveal className="flex items-center gap-3.5 mb-6">
          <span className="font-mono-tabular text-xs font-semibold tracking-[0.16em] text-[#E8CCA0]">
            Chapter 07
          </span>
          <span
            aria-hidden="true"
            className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#F6EEDF] via-[#E8CCA0] to-transparent"
          />
          <span className="text-xs font-medium tracking-[0.06em] text-[#DECDBB]">
            Contact
          </span>
        </div>

        {/* Blended rounded executive contact panel */}
        <div
          data-closing-reveal
          className="burgundy-surface-warm rounded-3xl p-7 sm:p-10 lg:p-12"
        >
          <div className="max-w-3xl mb-10">
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[0.02em] leading-[0.96] text-[#F6EEDF] balance">
              Let&apos;s build something{' '}
              <span className="text-[#E8CCA0]">enduring together.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#DECDBB] max-w-[54ch]">
              {PORTFOLIO_PROFILE.closingStatement}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pt-8 border-t border-[#F6EEDF]/14">
            {/* Direct Contact & Actions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-2">
                  Direct Email
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PORTFOLIO_PROFILE.email}`}
                    className="font-display text-2xl sm:text-3xl font-bold tracking-[0.02em] text-[#F6EEDF] hover:text-[#E8CCA0] transition-colors inline-flex items-center gap-2.5 break-all"
                  >
                    <Mail className="w-5 h-5 text-[#E8CCA0] shrink-0" />
                    <span>{PORTFOLIO_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="apple-glass-secondary inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E8CCA0]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#DECDBB]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-2">
                  Phone · {PORTFOLIO_PROFILE.location}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:${PORTFOLIO_PROFILE.phoneRaw}`}
                    className="font-mono-tabular text-base font-medium text-[#DECDBB] hover:text-[#F6EEDF] transition-colors inline-flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#E8CCA0]" />
                    <span>{PORTFOLIO_PROFILE.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PORTFOLIO_PROFILE.phoneRaw, 'phone')}
                    aria-label="Copy phone number"
                    className="apple-glass-secondary inline-flex items-center gap-1.5 min-h-[34px] px-3.5 py-1 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E8CCA0]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#DECDBB]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <MagneticWrap disabled={reducedMotion}>
                  <a
                    href={PORTFOLIO_PROFILE.resumePdfPath}
                    download={PORTFOLIO_PROFILE.resumeFileName}
                    className="apple-glass-primary inline-flex items-center justify-center gap-2.5 min-h-[48px] px-6 py-3 rounded-full text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <Download className="w-4 h-4 text-[#E8CCA0]" />
                    <span>Download Resume</span>
                  </a>
                </MagneticWrap>

                <MagneticWrap disabled={reducedMotion}>
                  <button
                    type="button"
                    onClick={onOpenRecruiterView}
                    className="apple-glass-secondary inline-flex items-center justify-center min-h-[48px] px-5 py-3 rounded-full text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Open Recruiter View
                  </button>
                </MagneticWrap>
              </div>
            </div>

            {/* Verified External Profiles */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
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
                  handle: `${PORTFOLIO_PROFILE.codingStats.leetcodeSolved} Problems · shamir0829`,
                  href: PORTFOLIO_PROFILE.links.leetcode,
                },
                {
                  name: 'SkillRack',
                  handle: `${PORTFOLIO_PROFILE.codingStats.skillrackSolved} Problems · Verified`,
                  href: PORTFOLIO_PROFILE.links.skillrack,
                },
              ].map((profile) => (
                <a
                  key={profile.name}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl p-4 bg-[#22060E]/75 border border-[#F6EEDF]/14 hover:border-[#F6EEDF]/34 hover:bg-[#3A0C1A]/85 flex flex-col justify-between gap-3 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-2xl font-bold tracking-[0.02em] text-[#F6EEDF] group-hover:text-[#E8CCA0] transition-colors">
                      {profile.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#E8CCA0] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>
                  <span className="text-xs text-[#DECDBB] truncate">
                    {profile.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet blended closing colophon */}
        <div className="mt-10 pt-6 border-t border-[#F6EEDF]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#DECDBB]/80">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#F6EEDF] font-semibold">{PORTFOLIO_PROFILE.legalName}</span>
            <span aria-hidden="true" className="text-[#E8CCA0]">·</span>
            <span>{PORTFOLIO_PROFILE.concept}</span>
            <span aria-hidden="true" className="text-[#E8CCA0]">·</span>
            <span>{PORTFOLIO_PROFILE.location}</span>
          </div>

          <button
            type="button"
            onClick={onScrollTop}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#DECDBB] hover:text-[#F6EEDF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#E8CCA0]" />
          </button>
        </div>
      </div>
    </footer>
  );
}

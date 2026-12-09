import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Menu, X } from 'lucide-react';
import { CHAPTERS, PORTFOLIO_PROFILE, TOP_NAV_CHAPTER_IDS } from '../data/portfolio';
import { MagneticWrap } from './MagneticButton';

interface FloatingNavProps {
  activeChapter: string;
  onNavigate: (chapterId: string) => void;
  onOpenRecruiterView: () => void;
  introComplete: boolean;
  reducedMotion: boolean;
}

const DARK_STAGE_CHAPTERS = new Set(['chapter-02', 'chapter-03', 'chapter-07']);

export function FloatingNav({
  activeChapter,
  onNavigate,
  onOpenRecruiterView,
  introComplete,
  reducedMotion,
}: FloatingNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = CHAPTERS.filter((chapter) => TOP_NAV_CHAPTER_IDS.includes(chapter.id));
  const isDarkStage = DARK_STAGE_CHAPTERS.has(activeChapter);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isDarkStage
            ? 'bg-[#0B0D13]/90 backdrop-blur-md border-b border-[#C8D0DE]/16 shadow-[0_12px_32px_-16px_rgba(0,0,0,0.65)]'
            : scrolled
              ? 'bg-[#E2E6EE]/92 backdrop-blur-md border-b border-[#090B10]/12 shadow-[0_8px_28px_-16px_rgba(9,11,16,0.16)]'
              : 'bg-gradient-to-b from-[#E2E6EE]/90 to-transparent border-b border-transparent'
        } ${introComplete ? 'opacity-100 translate-y-0' : 'opacity-95'}`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Single-line bold cinematic brand wordmark */}
          <a
            href="#chapter-00"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('chapter-00');
            }}
            className={`font-display text-base sm:text-lg font-extrabold tracking-[-0.025em] whitespace-nowrap shrink-0 transition-colors duration-300 hover:opacity-75 ${
              isDarkStage ? 'text-[#F6F8FB]' : 'text-[#090B10]'
            }`}
          >
            {PORTFOLIO_PROFILE.name}
          </a>

          {/* Zone 2: Clean single-line chapter links with adaptive brushed silver indicator */}
          <nav
            aria-label="Primary chapters"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium"
          >
            {navItems.map((chapter) => {
              const isActive =
                activeChapter === chapter.id ||
                (chapter.id === 'chapter-05' && activeChapter === 'chapter-06');
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(chapter.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isDarkStage
                      ? isActive
                        ? 'text-[#F6F8FB] font-semibold'
                        : 'text-[#9CA5B7] hover:text-[#F6F8FB]'
                      : isActive
                        ? 'text-[#090B10] font-semibold'
                        : 'text-[#4E5666] hover:text-[#090B10]'
                  }`}
                >
                  {chapter.navLabel}
                  {isActive && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'nav-active-indicator'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                        isDarkStage
                          ? 'bg-[#E2E7F0] shadow-[0_0_12px_rgba(226,232,244,0.85)]'
                          : 'bg-[#090B10] shadow-[0_0_10px_rgba(148,158,176,0.9)]'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Magnetic Recruiter View CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticWrap disabled={reducedMotion} strength={0.2}>
              <button
                type="button"
                onClick={onOpenRecruiterView}
                className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 text-xs font-bold tracking-[0.02em] transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
                  isDarkStage
                    ? 'text-[#090B10] bg-[#F4F6FA] hover:bg-[#DCE2EC] border border-[#F4F6FA] silver-glow-dark'
                    : 'text-[#F6F8FB] bg-[#0B0D13] hover:bg-[#191E2A] border border-[#C8D0DE]/35 silver-glow'
                }`}
              >
                Recruiter View
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden inline-flex items-center justify-center w-11 h-11 border transition-colors cursor-pointer ${
                isDarkStage
                  ? 'border-[#C8D0DE]/25 bg-[#141822] text-[#F6F8FB] hover:border-[#F6F8FB]/55'
                  : 'border-[#090B10]/20 bg-[#EFF2F6] text-[#090B10] hover:border-[#090B10]/55'
              }`}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="no-print fixed inset-0 z-50 lg:hidden bg-[#0B0D13]/98 backdrop-blur-md flex flex-col justify-between px-6 py-6 text-[#F6F8FB]"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-display text-lg font-extrabold text-[#F6F8FB]">
                {PORTFOLIO_PROFILE.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#C8D0DE]/25 bg-[#141822] text-[#F6F8FB] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile chapters" className="my-auto flex flex-col divide-y divide-[#C8D0DE]/14">
              {CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleNavClick(chapter.id)}
                    className={`flex items-center justify-between min-h-[52px] py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#F6F8FB]'
                        : 'text-[#8E97A8] hover:text-[#F6F8FB]'
                    }`}
                  >
                    <span className="font-display text-2xl font-extrabold tracking-tight">
                      {chapter.chapterTitle}
                    </span>
                    <span
                      className={`font-mono-tabular text-xs font-semibold ${
                        isActive ? 'text-[#F6F8FB]' : 'text-[#6B7487]'
                      }`}
                    >
                      {chapter.index}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 pt-4 border-t border-[#C8D0DE]/14">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRecruiterView();
                }}
                className="w-full min-h-[46px] px-5 py-3 text-sm font-bold text-[#090B10] bg-[#F4F6FA] cursor-pointer"
              >
                Open Recruiter View
              </button>
              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 py-3 text-sm font-semibold text-[#F6F8FB] bg-[#141822] border border-[#C8D0DE]/25"
              >
                <Download className="w-4 h-4 text-[#C8D0DE]" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

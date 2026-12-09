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
          scrolled
            ? 'bg-[#2B0812]/86 backdrop-blur-md border-b border-[#F6EEDF]/14 shadow-[0_12px_36px_-18px_rgba(10,1,4,0.8)]'
            : 'bg-gradient-to-b from-[#2B0812]/90 to-transparent border-b border-transparent'
        } ${introComplete ? 'opacity-100 translate-y-0' : 'opacity-95'}`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
          {/* Zone 1: Bold Thunder wordmark in warm cream */}
          <a
            href="#chapter-00"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('chapter-00');
            }}
            className="font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-[0.03em] text-[#F6EEDF] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#E8CCA0]"
          >
            {PORTFOLIO_PROFILE.name}
          </a>

          {/* Zone 2: Clean single-line chapter links in Open Sauce Sans */}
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
                    isActive
                      ? 'text-[#F6EEDF] font-semibold'
                      : 'text-[#DECDBB]/75 hover:text-[#F6EEDF]'
                  }`}
                >
                  {chapter.navLabel}
                  {isActive && (
                    <motion.span
                      layoutId={reducedMotion ? undefined : 'nav-active-indicator'}
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#F6EEDF] via-[#E8CCA0] to-[#D96B84]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Subtle Apple Glass Recruiter View CTA + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <MagneticWrap disabled={reducedMotion} strength={0.2}>
              <button
                type="button"
                onClick={onOpenRecruiterView}
                className="apple-glass-primary inline-flex items-center justify-center min-h-[40px] px-5 py-2 rounded-full text-xs font-semibold tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Recruiter View
              </button>
            </MagneticWrap>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="apple-glass-secondary lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full cursor-pointer"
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
            className="no-print fixed inset-0 z-50 lg:hidden bg-gradient-to-b from-[#2B0812]/98 via-[#370B18]/98 to-[#22060E]/98 backdrop-blur-md flex flex-col justify-between px-6 py-6 text-[#F6EEDF]"
          >
            <div className="flex items-center justify-between h-11">
              <span className="font-display text-2xl font-extrabold tracking-[0.03em] text-[#F6EEDF]">
                {PORTFOLIO_PROFILE.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="apple-glass-secondary inline-flex items-center justify-center w-11 h-11 rounded-full cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile chapters" className="my-auto flex flex-col divide-y divide-[#F6EEDF]/12">
              {CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleNavClick(chapter.id)}
                    className={`flex items-center justify-between min-h-[50px] py-3 text-left transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#F6EEDF]'
                        : 'text-[#DECDBB]/75 hover:text-[#F6EEDF]'
                    }`}
                  >
                    <span className="font-display text-3xl font-extrabold tracking-[0.02em]">
                      {chapter.chapterTitle}
                    </span>
                    <span
                      className={`font-mono-tabular text-xs font-semibold ${
                        isActive ? 'text-[#E8CCA0]' : 'text-[#DECDBB]/55'
                      }`}
                    >
                      {chapter.index}
                    </span>
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-3 pt-4 border-t border-[#F6EEDF]/14">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenRecruiterView();
                }}
                className="apple-glass-primary w-full min-h-[46px] px-5 py-3 rounded-full text-sm font-semibold cursor-pointer"
              >
                Open Recruiter View
              </button>
              <a
                href={PORTFOLIO_PROFILE.resumePdfPath}
                download={PORTFOLIO_PROFILE.resumeFileName}
                className="apple-glass-secondary inline-flex items-center justify-center gap-2 w-full min-h-[46px] px-5 py-3 rounded-full text-sm font-medium"
              >
                <Download className="w-4 h-4 text-[#E8CCA0]" />
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

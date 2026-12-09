import { useEffect, useState } from 'react';
import { CHAPTERS } from '../data/portfolio';

interface ChapterRailProps {
  activeChapter: string;
  onNavigate: (chapterId: string) => void;
}

export function ChapterRail({ activeChapter, onNavigate }: ChapterRailProps) {
  const activeMeta = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <>
      {/* Top scroll-storytelling warm cream hairline */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#F6EEDF] via-[#E8CCA0] to-[#D96B84] shadow-[0_0_10px_rgba(246,238,223,0.45)] transition-all duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {/* Desktop vertical chapter indicator */}
      <aside
        aria-label="Chapter progress"
        className="no-print hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        <div className="mb-2 text-right">
          <span className="font-mono-tabular text-[11px] font-semibold tracking-[0.14em] text-[#E8CCA0] block">
            {activeMeta.index} / 07
          </span>
          <span className="text-[11px] text-[#DECDBB]/80 block max-w-[116px] truncate">
            {activeMeta.chapterTitle}
          </span>
        </div>

        <div className="flex flex-col items-end gap-2">
          {CHAPTERS.map((chapter) => {
            const isActive = chapter.id === activeChapter;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                aria-label={`Jump to Chapter ${chapter.index}: ${chapter.chapterTitle}`}
                aria-current={isActive ? 'location' : undefined}
                className="group flex items-center gap-2.5 py-1 cursor-pointer"
              >
                <span
                  className={`font-mono-tabular text-[10px] font-semibold transition-opacity duration-200 ${
                    isActive
                      ? 'opacity-100 text-[#F6EEDF]'
                      : 'opacity-0 group-hover:opacity-100 text-[#DECDBB]'
                  }`}
                >
                  {chapter.index}
                </span>
                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-8 bg-gradient-to-r from-[#F6EEDF] to-[#E8CCA0] shadow-[0_0_10px_rgba(246,238,223,0.5)]'
                      : 'w-3 bg-[#F6EEDF]/28 group-hover:w-5 group-hover:bg-[#E8CCA0]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}

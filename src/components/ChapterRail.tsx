import { useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { CHAPTERS } from '../data/portfolio';

interface ChapterRailProps {
  activeChapter: string;
  onNavigate: (chapterId: string) => void;
  audioPlaying: boolean;
  onToggleAudio: () => void;
}

const DARK_STAGE_CHAPTERS = new Set(['chapter-02', 'chapter-03', 'chapter-07']);

export function ChapterRail({
  activeChapter,
  onNavigate,
  audioPlaying,
  onToggleAudio,
}: ChapterRailProps) {
  const activeMeta = CHAPTERS.find((c) => c.id === activeChapter) ?? CHAPTERS[0];
  const [scrollProgress, setScrollProgress] = useState(0);
  const isDarkStage = DARK_STAGE_CHAPTERS.has(activeChapter);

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
      {/* Top scroll-storytelling brushed silver hairline */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2.5px] bg-transparent"
      >
        <div
          className={`h-full origin-left transition-all duration-150 ease-out ${
            isDarkStage
              ? 'bg-[#E2E7F0] shadow-[0_0_12px_rgba(226,232,244,0.85)]'
              : 'bg-[#090B10] shadow-[0_0_10px_rgba(148,158,176,0.9)]'
          }`}
          style={{ transform: `scaleX(${scrollProgress.toFixed(4)})` }}
        />
      </div>

      {/* Desktop vertical chapter indicator — adapts cleanly to light and obsidian chapters */}
      <aside
        aria-label="Chapter progress"
        className="no-print hidden xl:flex fixed right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3 transition-colors duration-300"
      >
        <div className="mb-2 text-right">
          <span
            className={`font-mono-tabular text-[11px] font-bold tracking-[0.14em] block ${
              isDarkStage ? 'text-[#F6F8FB]' : 'text-[#090B10]'
            }`}
          >
            {activeMeta.index} / 07
          </span>
          <span
            className={`text-[11px] block max-w-[116px] truncate ${
              isDarkStage ? 'text-[#9CA5B7]' : 'text-[#4E5666]'
            }`}
          >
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
                      ? isDarkStage
                        ? 'opacity-100 text-[#F6F8FB]'
                        : 'opacity-100 text-[#090B10]'
                      : isDarkStage
                        ? 'opacity-0 group-hover:opacity-100 text-[#9CA5B7]'
                        : 'opacity-0 group-hover:opacity-100 text-[#4E5666]'
                  }`}
                >
                  {chapter.index}
                </span>
                <span
                  className={`block h-[2px] transition-all duration-300 ${
                    isActive
                      ? isDarkStage
                        ? 'w-8 bg-[#F6F8FB] shadow-[0_0_12px_rgba(226,232,244,0.9)]'
                        : 'w-8 bg-[#090B10] shadow-[0_0_10px_rgba(148,158,176,0.95)]'
                      : isDarkStage
                        ? 'w-3 bg-[#C8D0DE]/35 group-hover:w-5 group-hover:bg-[#E2E7F0]'
                        : 'w-3 bg-[#090B10]/25 group-hover:w-5 group-hover:bg-[#090B10]/70'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Discreet ambient sound toggle */}
      <div className="no-print fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-30">
        <button
          type="button"
          onClick={onToggleAudio}
          aria-pressed={audioPlaying}
          aria-label={audioPlaying ? 'Mute ambient audio' : 'Play ambient cinema audio'}
          className={`inline-flex items-center gap-2.5 min-h-[42px] px-3.5 py-2 backdrop-blur-md border text-xs font-semibold transition-all duration-300 whitespace-nowrap shrink-0 cursor-pointer ${
            isDarkStage
              ? audioPlaying
                ? 'bg-[#171C27]/95 border-[#E2E7F0]/60 text-[#F6F8FB] silver-glow-dark-strong'
                : 'bg-[#121620]/90 border-[#C8D0DE]/25 text-[#D4DAE5] hover:border-[#F6F8FB]/55 hover:text-white silver-glow-dark'
              : audioPlaying
                ? 'bg-[#0B0D13] border-[#C8D0DE]/45 text-[#F6F8FB] silver-glow-strong'
                : 'bg-[#EFF2F6]/92 border-[#090B10]/20 text-[#090B10] hover:border-[#090B10]/55 silver-glow'
          }`}
        >
          {audioPlaying ? (
            <Volume2 className="w-3.5 h-3.5" />
          ) : (
            <VolumeX className="w-3.5 h-3.5 opacity-75" />
          )}
          <span className="hidden sm:inline">{audioPlaying ? 'Sound On' : 'Ambient Audio'}</span>
          <span aria-hidden="true" className="flex items-end gap-[2px] h-3">
            <span
              className={`w-[2px] bg-current transition-all duration-300 ${
                audioPlaying ? 'h-3 animate-pulse' : 'h-1 opacity-45'
              }`}
            />
            <span
              className={`w-[2px] bg-current transition-all duration-300 ${
                audioPlaying ? 'h-2' : 'h-1 opacity-45'
              }`}
            />
            <span
              className={`w-[2px] bg-current transition-all duration-300 ${
                audioPlaying ? 'h-2.5 animate-pulse' : 'h-1 opacity-45'
              }`}
            />
          </span>
        </button>
      </div>
    </>
  );
}

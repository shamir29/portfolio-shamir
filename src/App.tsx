import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CHAPTERS, type ProjectItem } from './data/portfolio';
import { cinemaAudio } from './utils/ambientAudio';
import { CinematicBackdrop } from './components/CinematicBackdrop';
import { FloatingNav } from './components/FloatingNav';
import { ChapterRail } from './components/ChapterRail';
import { HeroIntro } from './components/HeroIntro';
import { JourneyChapter } from './components/JourneyChapter';
import { EngineeringChapter } from './components/EngineeringChapter';
import { ProductionsChapter } from './components/ProductionsChapter';
import { ExperimentsChapter } from './components/ExperimentsChapter';
import { MilestonesChapter } from './components/MilestonesChapter';
import { WhatsNextChapter } from './components/WhatsNextChapter';
import { ContactChapter } from './components/ContactChapter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { RecruiterDrawer } from './components/RecruiterDrawer';
import { PrintableResumeSheet } from './components/PrintableResumeSheet';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [activeChapter, setActiveChapter] = useState<string>('chapter-00');
  const [introComplete, setIntroComplete] = useState<boolean>(reducedMotion);
  const [forceSkipIntro, setForceSkipIntro] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [recruiterOpen, setRecruiterOpen] = useState<boolean>(false);
  const [audioPlaying, setAudioPlaying] = useState<boolean>(false);

  // React to OS reduced-motion preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setIntroComplete(true);
      }
    };
    mediaQuery.addEventListener('change', onChange);
    return () => mediaQuery.removeEventListener('change', onChange);
  }, []);

  // Track active chapter cleanly via ScrollTrigger
  useEffect(() => {
    const triggers = CHAPTERS.map((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return null;
      return ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => setActiveChapter(chapter.id),
        onEnterBack: () => setActiveChapter(chapter.id),
      });
    }).filter((t): t is ScrollTrigger => t !== null);

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  // Clean up Web Audio context on unmount
  useEffect(() => {
    return () => {
      cinemaAudio.dispose();
    };
  }, []);

  const handleNavigate = useCallback(
    (chapterId: string) => {
      if (!introComplete) {
        setForceSkipIntro(true);
        setIntroComplete(true);
      }
      const target = document.getElementById(chapterId);
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
      }
    },
    [introComplete, reducedMotion]
  );

  const handleOpenRecruiterView = useCallback(() => {
    if (!introComplete) {
      setForceSkipIntro(true);
      setIntroComplete(true);
    }
    setRecruiterOpen(true);
  }, [introComplete]);

  const handleIntroComplete = useCallback(() => {
    setIntroComplete(true);
  }, []);

  const handleToggleAudio = useCallback(async () => {
    const playing = await cinemaAudio.toggle();
    setAudioPlaying(playing);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E2E6EE] text-[#090B10] selection:bg-[#0B0D13] selection:text-[#F6F8FB]">
      <CinematicBackdrop reducedMotion={reducedMotion} />

      <a
        href="#chapter-01"
        onClick={(e) => {
          e.preventDefault();
          handleNavigate('chapter-01');
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#14171F] focus:text-[#F5F6F8] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <FloatingNav
        activeChapter={activeChapter}
        onNavigate={handleNavigate}
        onOpenRecruiterView={handleOpenRecruiterView}
        introComplete={introComplete}
        reducedMotion={reducedMotion}
      />

      <ChapterRail
        activeChapter={activeChapter}
        onNavigate={handleNavigate}
        audioPlaying={audioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      <main className="no-print relative z-10">
        <HeroIntro
          reducedMotion={reducedMotion}
          forceSkip={forceSkipIntro}
          onIntroComplete={handleIntroComplete}
          onExploreWork={() => handleNavigate('chapter-03')}
        />

        <JourneyChapter reducedMotion={reducedMotion} />

        <EngineeringChapter reducedMotion={reducedMotion} />

        <ProductionsChapter
          reducedMotion={reducedMotion}
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <ExperimentsChapter reducedMotion={reducedMotion} />

        <MilestonesChapter reducedMotion={reducedMotion} />

        <WhatsNextChapter reducedMotion={reducedMotion} />

        <ContactChapter
          reducedMotion={reducedMotion}
          onOpenRecruiterView={handleOpenRecruiterView}
          onScrollTop={() => handleNavigate('chapter-00')}
        />
      </main>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={(project) => setSelectedProject(project)}
        reducedMotion={reducedMotion}
      />

      <RecruiterDrawer
        open={recruiterOpen}
        onClose={() => setRecruiterOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
        reducedMotion={reducedMotion}
      />

      <PrintableResumeSheet />
    </div>
  );
}

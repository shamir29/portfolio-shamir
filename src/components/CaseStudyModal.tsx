import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
  reducedMotion,
}: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex !== -1) {
        const next = PROJECTS[(currentIndex + 1) % PROJECTS.length];
        onSelectProject(next);
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        const prev = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx !== -1
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx !== -1 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="no-print fixed inset-0 z-50 bg-[#E5E8EF]/98 backdrop-blur-md overflow-y-auto text-[#090B10]"
        >
          {/* Sticky top modal bar */}
          <div className="sticky top-0 z-20 bg-[#0B0D13]/95 backdrop-blur-md border-b border-[#C8D0DE]/16 text-[#F6F8FB]">
            <div className="mx-auto max-w-[1200px] px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
              <div className="flex items-center gap-3 min-w-0 text-xs text-[#9CA5B7]">
                <span className="font-mono-tabular font-semibold text-[#C8D0DE] shrink-0">
                  Case Study {project.index} / {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[#565F70]">·</span>
                <span className="truncate text-[#F6F8FB] font-semibold">
                  {project.title}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 bg-[#141822] border border-[#C8D0DE]/25 hover:border-[#F6F8FB]/60 text-xs font-semibold text-[#F6F8FB] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* High-Contrast Deep Obsidian Cinema Stage for Seamlessly Blended Showcase Visual */}
          <div className="bg-[#0B0D13] text-[#F6F8FB] border-b border-[#C8D0DE]/16">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-10 sm:pt-14 pb-12"
            >
              {/* Header block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-10">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#9CA5B7] mb-3">
                    <span className="font-medium text-[#D4DAE5]">{project.category}</span>
                    {project.timeframe && (
                      <>
                        <span aria-hidden="true" className="text-[#565F70]">·</span>
                        <span className="font-mono-tabular font-semibold text-[#9CA5B7]">
                          {project.timeframe}
                        </span>
                      </>
                    )}
                  </div>

                  <h2
                    id="case-study-title"
                    className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-[-0.03em] leading-[1.06] text-[#F6F8FB] balance"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 text-base sm:text-lg text-[#B5BECB]">
                    {project.subtitle}
                  </p>
                </div>

                <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-end gap-3">
                  <a
                    href={project.githubRepoUrl ?? project.githubProfileFallback}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-xs font-bold text-[#090B10] bg-[#F4F6FA] hover:bg-[#DCE2EC] silver-glow-dark transition-all whitespace-nowrap shrink-0"
                  >
                    <span>
                      {project.githubRepoUrl ? 'View Repository' : 'View on GitHub'}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  {project.liveDemoUrl ? (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 text-xs font-semibold text-[#F6F8FB] bg-[#141822] border border-[#C8D0DE]/28 hover:border-[#F6F8FB]/60 transition-all whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center min-h-[42px] px-4 py-2.5 text-xs text-[#8E97A8] bg-[#121620] border border-[#C8D0DE]/14">
                      Live demo link available on request
                    </span>
                  )}
                </div>
              </div>

              {/* Seamlessly blended cinema showcase */}
              <div className="obsidian-silver-frame silver-glow-dark-strong overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0D13]">
                  {!imgError ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="showcase-seamless-blend w-full h-full object-cover contrast-[1.05]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-[#121620] p-10">
                      <Layers className="w-9 h-9 text-[#9CA5B7] mb-3" />
                      <span className="font-display text-xl font-bold text-[#F6F8FB]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </div>
                {project.isPlaceholderVisual && (
                  <div className="px-5 py-2.5 border-t border-[#C8D0DE]/14 bg-[#0E1118] flex items-center justify-between text-[11px] text-[#8E97A8]">
                    <span>Conceptual product showcase — ready for direct screenshot swap.</span>
                    <span className="font-mono-tabular text-[#A2ABB9]">16:9</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Structured case study dossier on contrasting platinum-stone surface */}
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Left: Problem Statement & Key Features */}
              <div className="lg:col-span-7 space-y-10">
                <div>
                  <h3 className="font-mono-tabular text-xs font-bold tracking-[0.12em] text-[#4E5666] mb-3.5">
                    01. Problem Statement
                  </h3>
                  <p className="text-[15px] sm:text-base leading-[1.74] text-[#1D222D]">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="pt-8 border-t border-[#090B10]/14">
                  <h3 className="font-mono-tabular text-xs font-bold tracking-[0.12em] text-[#4E5666] mb-4">
                    02. Key Features
                  </h3>
                  <ul className="space-y-4">
                    {project.keyFeatures.map((feature, idx) => (
                      <li
                        key={feature}
                        className="flex items-start gap-4 text-[15px] leading-[1.7] text-[#343A47]"
                      >
                        <span className="font-mono-tabular text-xs font-bold text-[#586070] mt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Architecture Overview & Tech Stack */}
              <div className="lg:col-span-5 space-y-10">
                <div>
                  <h3 className="font-mono-tabular text-xs font-bold tracking-[0.12em] text-[#4E5666] mb-4">
                    03. Architecture Overview
                  </h3>
                  <div className="divide-y divide-[#090B10]/12 border-y border-[#090B10]/14 bg-[#EFF2F6] px-5">
                    {project.architecture.map((tier) => (
                      <div key={tier.layer} className="py-4">
                        <p className="font-display text-sm font-extrabold text-[#090B10]">
                          {tier.layer}
                        </p>
                        <p className="mt-1.5 text-[13px] leading-[1.68] text-[#424957]">
                          {tier.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono-tabular text-xs font-bold tracking-[0.12em] text-[#4E5666] mb-3">
                    04. Technology Stack
                  </h3>
                  <p className="text-sm leading-[1.8] font-semibold text-[#090B10]">
                    {project.techStack.map((tech, idx) => (
                      <span key={tech}>
                        {tech}
                        {idx < project.techStack.length - 1 && (
                          <span aria-hidden="true" className="mx-2 text-[#8E97A8]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal footer navigation between productions */}
            <div className="mt-14 pt-8 border-t border-[#090B10]/14 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="inline-flex items-center gap-3 min-h-[50px] px-5 py-2.5 bg-[#EFF2F6] border border-[#090B10]/16 hover:border-[#090B10]/50 silver-glow text-left transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#4E5666] shrink-0" />
                  <div>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.08em] text-[#586070]">
                      Previous Production
                    </span>
                    <span className="block text-sm font-bold text-[#090B10]">
                      {prevProject.title}
                    </span>
                  </div>
                </button>
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="inline-flex items-center justify-end gap-3 min-h-[50px] px-5 py-2.5 bg-[#EFF2F6] border border-[#090B10]/16 hover:border-[#090B10]/50 silver-glow text-right transition-all cursor-pointer"
                >
                  <div>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.08em] text-[#586070]">
                      Next Production
                    </span>
                    <span className="block text-sm font-bold text-[#090B10]">
                      {nextProject.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#4E5666] shrink-0" />
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

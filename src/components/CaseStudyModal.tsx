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
          className="no-print fixed inset-0 z-50 bg-gradient-to-b from-[#2B0812]/98 via-[#340A16]/98 to-[#22060E]/98 backdrop-blur-md overflow-y-auto text-[#F6EEDF]"
        >
          {/* Sticky top modal bar */}
          <div className="sticky top-0 z-20 bg-[#2B0812]/90 backdrop-blur-md border-b border-[#F6EEDF]/14">
            <div className="mx-auto max-w-[1160px] px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
              <div className="flex items-center gap-3 min-w-0 text-xs text-[#DECDBB]">
                <span className="font-mono-tabular font-semibold text-[#E8CCA0] shrink-0">
                  Case Study {project.index} / {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[#D96B84]">·</span>
                <span className="truncate text-[#F6EEDF] font-semibold">
                  {project.title}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="apple-glass-secondary inline-flex items-center justify-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Close</span>
                <X className="w-4 h-4 text-[#E8CCA0]" />
              </button>
            </div>
          </div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-[1160px] px-5 sm:px-8 py-10 sm:py-14 space-y-10"
          >
            {/* Header block */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#DECDBB] mb-3">
                  <span className="font-semibold text-[#D96B84]">{project.category}</span>
                  {project.timeframe && (
                    <>
                      <span aria-hidden="true" className="text-[#E8CCA0]">·</span>
                      <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                        {project.timeframe}
                      </span>
                    </>
                  )}
                </div>

                <h2
                  id="case-study-title"
                  className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[0.02em] leading-[0.98] text-[#F6EEDF] balance"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-base sm:text-lg text-[#DECDBB]">
                  {project.subtitle}
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <a
                  href={project.githubRepoUrl ?? project.githubProfileFallback}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="apple-glass-primary inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <span>
                    {project.githubRepoUrl ? 'View Repository' : 'View on GitHub'}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E8CCA0]" />
                </a>

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="apple-glass-secondary inline-flex items-center justify-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#E8CCA0]" />
                  </a>
                )}
              </div>
            </div>

            {/* Full-clarity colorful showcase screen */}
            <div className="burgundy-surface-warm rounded-2xl p-2.5 sm:p-3">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#F6EEDF]/18 bg-[#22060E]">
                {!imgError ? (
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-[#3A0C1A] p-10">
                    <Layers className="w-9 h-9 text-[#E8CCA0] mb-3" />
                    <span className="font-display text-2xl font-bold text-[#F6EEDF]">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Structured case study dossier in rounded cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div className="burgundy-surface rounded-2xl p-6 sm:p-7">
                  <h3 className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[#E8CCA0] mb-3">
                    01. Problem Statement
                  </h3>
                  <p className="text-[15px] leading-[1.74] text-[#F6EEDF]/92">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="burgundy-surface rounded-2xl p-6 sm:p-7">
                  <h3 className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[#E8CCA0] mb-4">
                    02. Key Features
                  </h3>
                  <ul className="space-y-3.5">
                    {project.keyFeatures.map((feature, idx) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3.5 text-sm leading-[1.7] text-[#DECDBB]"
                      >
                        <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0] mt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-6">
                <div className="burgundy-surface rounded-2xl p-6 sm:p-7">
                  <h3 className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[#E8CCA0] mb-4">
                    03. Architecture Overview
                  </h3>
                  <div className="divide-y divide-[#F6EEDF]/14">
                    {project.architecture.map((tier) => (
                      <div key={tier.layer} className="py-3.5 first:pt-0 last:pb-0">
                        <p className="font-display text-xl font-bold tracking-[0.02em] text-[#F6EEDF]">
                          {tier.layer}
                        </p>
                        <p className="mt-1 text-xs leading-[1.68] text-[#DECDBB]">
                          {tier.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="burgundy-surface-warm rounded-2xl p-6">
                  <h3 className="font-mono-tabular text-xs font-semibold tracking-[0.12em] text-[#E8CCA0] mb-3">
                    04. Technology Stack
                  </h3>
                  <p className="text-xs leading-[1.8] font-mono-tabular text-[#F6EEDF]">
                    {project.techStack.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal footer navigation between productions */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              {prevProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(prevProject)}
                  className="apple-glass-secondary inline-flex items-center gap-3 min-h-[52px] px-5 py-2.5 rounded-2xl text-left cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 text-[#E8CCA0] shrink-0" />
                  <div>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.08em] text-[#DECDBB]">
                      Previous
                    </span>
                    <span className="block text-sm font-semibold text-[#F6EEDF]">
                      {prevProject.title}
                    </span>
                  </div>
                </button>
              )}

              {nextProject && (
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="apple-glass-secondary inline-flex items-center justify-end gap-3 min-h-[52px] px-5 py-2.5 rounded-2xl text-right cursor-pointer"
                >
                  <div>
                    <span className="block font-mono-tabular text-[10px] tracking-[0.08em] text-[#DECDBB]">
                      Next
                    </span>
                    <span className="block text-sm font-semibold text-[#F6EEDF]">
                      {nextProject.title}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#E8CCA0] shrink-0" />
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

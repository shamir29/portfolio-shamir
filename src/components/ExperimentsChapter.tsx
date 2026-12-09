import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { EXPERIMENTS } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';

interface ExperimentsChapterProps {
  reducedMotion: boolean;
}

export function ExperimentsChapter({ reducedMotion }: ExperimentsChapterProps) {
  const [openId, setOpenId] = useState<string | null>(EXPERIMENTS[0]?.id ?? null);

  return (
    <section
      id="chapter-04"
      aria-label="Chapter 04: Experiments"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#E2E6EE]/95 border-t border-[#090B10]/14"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="04"
          label="Experiments"
          title="AI engineering, security analysis, and systems research."
          description="Focused technical explorations testing how deterministic tooling, language models, and backend concurrency behave under real engineering constraints."
          reducedMotion={reducedMotion}
          tone="light"
        />

        <div className="divide-y divide-[#090B10]/14 border-y border-[#090B10]/14">
          {EXPERIMENTS.map((experiment) => {
            const isOpen = openId === experiment.id;
            return (
              <article key={experiment.id} className="group">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : experiment.id)}
                  aria-expanded={isOpen}
                  aria-controls={`experiment-panel-${experiment.id}`}
                  className="w-full py-7 sm:py-9 text-left grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start cursor-pointer transition-colors hover:bg-[#EFF2F6]/70"
                >
                  <div className="lg:col-span-3 flex items-center gap-3 text-xs text-[#4E5666]">
                    <span className="font-mono-tabular font-bold text-[#090B10]">
                      {experiment.index}
                    </span>
                    <span aria-hidden="true" className="text-[#8E97A8]">·</span>
                    <span className="text-[#2E3440] font-semibold">{experiment.domain}</span>
                  </div>

                  <div className="lg:col-span-8">
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#090B10] group-hover:text-black transition-colors">
                      {experiment.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.72] text-[#3F4654] max-w-[60ch]">
                      {experiment.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 border transition-all ${
                        isOpen
                          ? 'bg-[#0B0D13] border-[#0B0D13] text-[#F6F8FB] silver-glow'
                          : 'bg-[#EFF2F6] border-[#090B10]/20 group-hover:border-[#090B10]/60 text-[#090B10]'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`experiment-panel-${experiment.id}`}
                      initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-9 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                        <div className="hidden lg:block lg:col-span-3" />
                        <div className="lg:col-span-8 pt-6 border-t border-[#090B10]/14 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-10">
                          <div>
                            <p className="font-mono-tabular text-[11px] font-bold tracking-[0.1em] text-[#4E5666] mb-2">
                              Research Focus
                            </p>
                            <p className="text-sm leading-[1.72] text-[#1D222D]">
                              {experiment.focus}
                            </p>
                          </div>

                          <div>
                            <p className="font-mono-tabular text-[11px] font-bold tracking-[0.1em] text-[#4E5666] mb-2">
                              Engineering Approach
                            </p>
                            <p className="text-sm leading-[1.72] text-[#3F4654]">
                              {experiment.approach}
                            </p>
                          </div>

                          <div className="md:col-span-2 pt-2">
                            <p className="text-xs text-[#4E5666]">
                              <span className="font-mono-tabular text-[#090B10] font-bold tracking-[0.06em] mr-2.5">
                                Tools
                              </span>
                              {experiment.technologies.map((tech, idx) => (
                                <span key={tech} className="text-[#1D222D] font-semibold">
                                  {tech}
                                  {idx < experiment.technologies.length - 1 && (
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
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

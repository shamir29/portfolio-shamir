import { EXPERIMENTS } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';

interface ExperimentsChapterProps {
  reducedMotion: boolean;
}

export function ExperimentsChapter({ reducedMotion }: ExperimentsChapterProps) {
  return (
    <section
      id="chapter-04"
      aria-label="Chapter 04: Experiments"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="04"
          label="Experiments"
          title="AI engineering, security analysis, and systems research."
          description="Focused technical explorations across deterministic code scanning, structured LLM outputs, and concurrent backend design."
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {EXPERIMENTS.map((experiment) => (
            <article
              key={experiment.id}
              className="burgundy-surface rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-200 hover:border-[#F6EEDF]/32"
            >
              <div>
                <div className="flex items-center gap-2.5 text-xs mb-3">
                  <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                    {experiment.index}
                  </span>
                  <span aria-hidden="true" className="text-[#D96B84]">·</span>
                  <span className="font-semibold text-[#D96B84]">{experiment.domain}</span>
                </div>

                <h3 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[0.02em] text-[#F6EEDF]">
                  {experiment.title}
                </h3>

                <p className="mt-2.5 text-sm leading-[1.7] text-[#DECDBB]">
                  {experiment.summary}
                </p>
              </div>

              <p className="pt-4 border-t border-[#F6EEDF]/14 font-mono-tabular text-[11px] font-medium text-[#E8CCA0]">
                {experiment.technologies.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';
import { TechEcosystem } from './TechEcosystem';

interface EngineeringChapterProps {
  reducedMotion: boolean;
}

export function EngineeringChapter({ reducedMotion }: EngineeringChapterProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="chapter-02"
      aria-label="Chapter 02: Engineering"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#0B0D13] text-[#F6F8FB] border-t border-[#C8D0DE]/16"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="02"
          label="Engineering"
          title="Systems, interfaces, and intelligence across the stack."
          description="Structured around architectural layers—from Java and Spring Boot services to React, Next.js, relational databases, and applied Gemini AI integrations."
          reducedMotion={reducedMotion}
          tone="dark"
        />

        {/* Animated Official SVG Technology Ecosystem */}
        <TechEcosystem reducedMotion={reducedMotion} />

        {/* Interactive architectural layer filter */}
        <div
          role="tablist"
          aria-label="Filter capabilities by engineering layer"
          className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10 border-b border-[#C8D0DE]/14"
        >
          {SKILL_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const count =
              category === 'All'
                ? SKILLS.length
                : SKILLS.filter((s) => s.category === category).length;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer border-b-2 -mb-[9px] ${
                  active
                    ? 'border-[#F6F8FB] text-[#F6F8FB]'
                    : 'border-transparent text-[#8E97A8] hover:text-[#F6F8FB]'
                }`}
              >
                {category}{' '}
                <span className="font-mono-tabular text-[11px] text-[#6B7487] ml-1">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial capability ledger */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-0 border-t border-[#C8D0DE]/14">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.article
                key={skill.name}
                layout={!reducedMotion}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="group py-7 border-b border-[#C8D0DE]/12 flex flex-col justify-between transition-colors hover:border-[#C8D0DE]/45"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 mb-2.5">
                    <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-[-0.02em] text-[#F6F8FB]">
                      {skill.name}
                    </h3>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#8E97A8] shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-[14px] leading-[1.68] text-[#A2ABB9]">
                    {skill.role}
                  </p>
                </div>

                <p className="mt-4 text-xs font-semibold text-[#7C8598]">
                  {skill.category}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

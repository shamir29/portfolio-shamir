import { ChapterHeader } from './ChapterHeader';
import { TechEcosystem } from './TechEcosystem';

interface EngineeringChapterProps {
  reducedMotion: boolean;
}

const CORE_PILLARS = [
  {
    index: '01',
    title: 'Backend & Applied AI',
    stack: 'Java · Spring Boot · Node.js · Gemini API · Semgrep · JWT',
    summary:
      'Production REST APIs, WebSocket brokers, role-based access control, and deterministic static analysis paired with AI triage.',
  },
  {
    index: '02',
    title: 'Frontend & Interfaces',
    stack: 'React · Next.js · TypeScript · JavaScript · Tailwind CSS',
    summary:
      'Responsive single-page apps, interactive seat-selection grids, and editorial interfaces engineered with strict type safety.',
  },
  {
    index: '03',
    title: 'Data, Cloud & Foundations',
    stack: 'MySQL · PostgreSQL · MongoDB · Docker · AWS · Git · DSA',
    summary:
      'Normalized relational ledgers, containerized deployments, and 510+ algorithmic problems solved across LeetCode and SkillRack.',
  },
];

export function EngineeringChapter({ reducedMotion }: EngineeringChapterProps) {
  return (
    <section
      id="chapter-02"
      aria-label="Chapter 02: Engineering"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="02"
          label="Engineering"
          title="Systems, interfaces, and intelligence across the stack."
          description="Core technologies used across full-stack platforms, enterprise workflows, and applied Gemini AI tooling."
          reducedMotion={reducedMotion}
        />

        {/* Animated Official SVG Technology Ecosystem */}
        <TechEcosystem reducedMotion={reducedMotion} />

        {/* Concise 3-layer capability summary */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          {CORE_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="burgundy-surface rounded-2xl p-6 flex flex-col justify-between transition-colors duration-200 hover:border-[#F6EEDF]/32"
            >
              <div>
                <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0] block mb-2">
                  {pillar.index}
                </span>
                <h3 className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[0.02em] text-[#F6EEDF]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.68] text-[#DECDBB]">
                  {pillar.summary}
                </p>
              </div>
              <p className="mt-5 pt-4 border-t border-[#F6EEDF]/14 font-mono-tabular text-[11px] font-medium text-[#E8CCA0] leading-[1.6]">
                {pillar.stack}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

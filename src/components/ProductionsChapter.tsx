import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Layers } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { ChapterHeader } from './ChapterHeader';
import { MagneticWrap } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface ProductionsChapterProps {
  reducedMotion: boolean;
  onSelectProject: (project: ProjectItem) => void;
}

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  imgFailed: boolean;
  onImageError: () => void;
  onOpen: () => void;
  reducedMotion: boolean;
}

function ProjectShowcaseCard({
  project,
  imgFailed,
  onImageError,
  onOpen,
  reducedMotion,
}: ProjectShowcaseCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 4.5,
      ry: (px - 0.5) * 5.5,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div style={{ perspective: '1200px' }} data-production-card>
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="burgundy-surface card-light-sweep group relative rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#F6EEDF]/34 will-change-transform"
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(0)`,
          boxShadow: tilt.hovered
            ? '0 28px 64px -20px rgba(10, 1, 4, 0.85), 0 0 32px -12px rgba(246, 238, 223, 0.16)'
            : undefined,
        }}
      >
        {/* Crisp, colorful full-clarity product UI screen */}
        <div className="p-3 pb-0">
          <button
            type="button"
            onClick={onOpen}
            aria-label={`Open case study for ${project.title}`}
            className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#F6EEDF]/18 bg-[#22060E] text-left cursor-pointer block"
          >
            {!imgFailed ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={onImageError}
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full bg-[#3A0C1A] flex flex-col items-center justify-center p-6 text-center">
                <Layers className="w-7 h-7 text-[#E8CCA0] mb-2.5" />
                <span className="font-display text-2xl font-bold text-[#F6EEDF]">
                  {project.title}
                </span>
              </div>
            )}

            {/* Subtle hover specular sheen without darkening the colorful screen */}
            {!reducedMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: tilt.hovered ? 1 : 0,
                  background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(246, 238, 223, 0.16) 0%, transparent 58%)`,
                }}
              />
            )}
          </button>
        </div>

        {/* Concise rounded card body */}
        <div className="p-6 flex flex-col flex-1 justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
              <span className="font-mono-tabular font-semibold text-[#E8CCA0]">
                {project.index} · {project.category}
              </span>
              {project.timeframe && (
                <span className="font-mono-tabular text-[11px] text-[#DECDBB]/80">
                  {project.timeframe}
                </span>
              )}
            </div>

            <h3 className="font-display text-3xl sm:text-[2rem] font-extrabold tracking-[0.02em] text-[#F6EEDF] leading-[1.02]">
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-[#D96B84]">
              {project.subtitle}
            </p>
            <p className="mt-3 text-sm leading-[1.68] text-[#DECDBB] line-clamp-3">
              {project.summary}
            </p>
          </div>

          <div className="space-y-4">
            <p className="pt-4 border-t border-[#F6EEDF]/14 text-[11px] leading-[1.7] font-mono-tabular text-[#E8CCA0]">
              {project.techStack.slice(0, 6).join(' · ')}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticWrap disabled={reducedMotion} strength={0.18}>
                <button
                  type="button"
                  onClick={onOpen}
                  className="apple-glass-primary inline-flex items-center justify-center gap-1.5 min-h-[40px] px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#E8CCA0]" />
                </button>
              </MagneticWrap>

              <a
                href={project.githubRepoUrl ?? project.githubProfileFallback}
                target="_blank"
                rel="noopener noreferrer"
                className="apple-glass-secondary inline-flex items-center justify-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0"
              >
                <span>{project.githubRepoUrl ? 'Source Code' : 'GitHub'}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#E8CCA0]" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ProductionsChapter({
  reducedMotion,
  onSelectProject,
}: ProductionsChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-production-card]', {
        opacity: 0,
        y: 24,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      aria-label="Chapter 03: Selected Productions"
      className="relative py-20 sm:py-24 lg:py-28 bg-transparent"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="03"
          label="Selected Productions"
          title="Six engineered productions from concept to architecture."
          description="Full-stack, AI, security, and reservation builds. Open any card to inspect the full architecture and breakdown."
          reducedMotion={reducedMotion}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
          {PROJECTS.map((project) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              imgFailed={Boolean(failedImages[project.id])}
              onImageError={() =>
                setFailedImages((prev) => ({ ...prev, [project.id]: true }))
              }
              onOpen={() => onSelectProject(project)}
              reducedMotion={reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

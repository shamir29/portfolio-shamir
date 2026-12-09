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

interface TiltShowcaseCardProps {
  project: ProjectItem;
  imgFailed: boolean;
  onImageError: () => void;
  onOpen: () => void;
  reducedMotion: boolean;
}

function TiltShowcaseCard({
  project,
  imgFailed,
  onImageError,
  onOpen,
  reducedMotion,
}: TiltShowcaseCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reducedMotion) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 7.5;
    const rx = (0.5 - py) * 6.5;
    setTilt({
      rx,
      ry,
      gx: px * 100,
      gy: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  };

  return (
    <div style={{ perspective: '1200px' }}>
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`Open case study for ${project.title}`}
        className="obsidian-silver-frame card-light-sweep group relative block w-full text-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform cursor-pointer"
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) translateZ(0)`,
          boxShadow: tilt.hovered
            ? '0 32px 72px -22px rgba(0, 0, 0, 0.92), 0 0 42px -8px rgba(220, 228, 244, 0.34)'
            : '0 22px 54px -22px rgba(0, 0, 0, 0.78), 0 0 26px -10px rgba(200, 208, 224, 0.16)',
        }}
      >
        <div className="relative z-10 aspect-[16/9] w-full overflow-hidden bg-[#0E1117]">
          {!imgFailed ? (
            <img
              data-production-media
              src={project.image}
              alt={project.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={onImageError}
              className="showcase-seamless-blend w-full h-[112%] -mt-[3%] object-cover contrast-[1.06] brightness-[0.98] transition-transform duration-700 ease-out group-hover:scale-[1.035] will-change-transform"
            />
          ) : (
            <div className="w-full h-full bg-[#121620] flex flex-col items-center justify-center p-8 text-center">
              <Layers className="w-8 h-8 text-[#9CA5B7] mb-3" />
              <span className="font-display text-xl font-bold text-[#F6F8FB]">
                {project.title}
              </span>
              <span className="mt-1 text-xs text-[#9CA5B7]">{project.category}</span>
            </div>
          )}

          {/* Perimeter atmospheric vignette melting showcase smoothly into obsidian stage */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 45%, transparent 56%, rgba(14, 17, 23, 0.65) 100%)',
            }}
          />

          {/* Pointer-tracked pure silver specular reflection */}
          {!reducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                opacity: tilt.hovered ? 1 : 0,
                background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 255, 255, 0.18) 0%, rgba(206, 214, 228, 0.08) 32%, transparent 62%)`,
              }}
            />
          )}

          {/* Bottom measured scrim strictly for corner label contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0E1117] via-[#0E1117]/65 to-transparent"
          />

          <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-[#F6F8FB]">
            <span className="font-mono-tabular tracking-[0.14em] text-[#C8D0DE]">
              Production {project.index}
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:translate-x-0.5 transition-transform duration-200">
              <span>Inspect Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#D4DAE5]" />
            </span>
          </div>
        </div>
      </button>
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
      const rows = gsap.utils.toArray<HTMLElement>('[data-production-row]');
      rows.forEach((row) => {
        const media = row.querySelector('[data-production-media]');
        const content = row.querySelector('[data-production-copy]');

        if (content) {
          gsap.from(content, {
            opacity: 0,
            y: 26,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: row,
              start: 'top 80%',
              once: true,
            },
          });
        }

        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapter-03"
      ref={sectionRef}
      aria-label="Chapter 03: Selected Productions"
      className="relative py-24 sm:py-32 lg:py-36 bg-[#0E1117] text-[#F6F8FB] border-t border-[#C8D0DE]/14"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <ChapterHeader
          index="03"
          label="Selected Productions"
          title="Six engineered productions from concept to architecture."
          description="Large-format full-stack, AI, security, and real-time builds. Select any production to inspect the full problem statement, system architecture, and technical breakdown."
          reducedMotion={reducedMotion}
          tone="dark"
        />

        <div className="divide-y divide-[#C8D0DE]/14">
          {PROJECTS.map((project, idx) => {
            const isEven = idx % 2 === 0;
            const imgFailed = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                data-production-row
                className="py-16 sm:py-20 first:pt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Seamlessly Blended Obsidian Showcase with 3D Tilt & Silver Specular Sweep */}
                <div
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <TiltShowcaseCard
                    project={project}
                    imgFailed={imgFailed}
                    onImageError={() =>
                      setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                    }
                    onOpen={() => onSelectProject(project)}
                    reducedMotion={reducedMotion}
                  />
                </div>

                {/* High-contrast editorial metadata & summary */}
                <div
                  data-production-copy
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#8E97A8] mb-4">
                    <span className="font-mono-tabular font-semibold text-[#F6F8FB]">
                      {project.index}
                    </span>
                    <span aria-hidden="true" className="text-[#565F70]">·</span>
                    <span className="font-medium text-[#C8D0DE]">{project.category}</span>
                    {project.timeframe && (
                      <>
                        <span aria-hidden="true" className="text-[#565F70]">·</span>
                        <span className="font-mono-tabular text-[#8E97A8]">{project.timeframe}</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#F6F8FB] balance">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-[#C8D0DE]">
                    {project.subtitle}
                  </p>

                  <p className="mt-5 text-[15px] leading-[1.74] text-[#9CA5B7]">
                    {project.summary}
                  </p>

                  {/* Clean unboxed editorial stack metadata */}
                  <div className="mt-6 pt-5 border-t border-[#C8D0DE]/14">
                    <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.1em] text-[#7C8598] mb-2">
                      Stack
                    </p>
                    <p className="text-xs leading-[1.8] font-medium text-[#D4DAE5]">
                      {project.techStack.map((item, techIdx) => (
                        <span key={item}>
                          {item}
                          {techIdx < project.techStack.length - 1 && (
                            <span aria-hidden="true" className="mx-2 text-[#565F70]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>
                  </div>

                  {/* High-contrast platinum & silver actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <MagneticWrap disabled={reducedMotion}>
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="group inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 text-xs font-bold tracking-[0.02em] text-[#090B10] bg-[#F4F6FA] hover:bg-[#DCE2EC] silver-glow-dark transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#343A47] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </MagneticWrap>

                    <a
                      href={project.githubRepoUrl ?? project.githubProfileFallback}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 text-xs font-semibold text-[#F4F6FA] bg-[#141822] border border-[#C8D0DE]/25 hover:border-[#F4F6FA]/60 hover:bg-[#1B202D] transition-colors duration-200 whitespace-nowrap shrink-0"
                    >
                      <span>{project.githubRepoUrl ? 'Source Repository' : 'GitHub Profile'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#C8D0DE]" />
                    </a>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C8D0DE] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

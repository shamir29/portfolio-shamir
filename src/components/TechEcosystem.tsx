import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { IconType } from 'react-icons';
import { FaAws, FaJava } from 'react-icons/fa6';
import {
  SiDocker,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

export interface TechLogoEntry {
  id: string;
  name: string;
  layer: string;
  summary: string;
  Icon: IconType;
  brandColor: string;
  floatDuration: string;
  floatDelay: string;
}

export const OFFICIAL_TECH_LOGOS: TechLogoEntry[] = [
  {
    id: 'java',
    name: 'Java',
    layer: 'Core Backend',
    summary: 'Primary backend language for Spring Boot services, ERP architectures, and algorithmic problem solving.',
    Icon: FaJava,
    brandColor: '#F59E0B',
    floatDuration: '5.2s',
    floatDelay: '0s',
  },
  {
    id: 'springboot',
    name: 'Spring Boot',
    layer: 'Enterprise APIs',
    summary: 'Production REST APIs, JWT security, WebSocket brokers, and Semgrep + Gemini pipelines.',
    Icon: SiSpringboot,
    brandColor: '#77C946',
    floatDuration: '6.1s',
    floatDelay: '0.4s',
  },
  {
    id: 'react',
    name: 'React',
    layer: 'Interactive UI',
    summary: 'Component-driven web applications, live seat maps, and responsive booking workflows.',
    Icon: SiReact,
    brandColor: '#61DAFB',
    floatDuration: '4.8s',
    floatDelay: '0.8s',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    layer: 'Full-Stack Web',
    summary: 'Structured React applications with clean routing and SEO-ready performance.',
    Icon: SiNextdotjs,
    brandColor: '#F6EEDF',
    floatDuration: '5.9s',
    floatDelay: '0.2s',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    layer: 'Type Architecture',
    summary: 'End-to-end static typing across UI modules, state contracts, and API models.',
    Icon: SiTypescript,
    brandColor: '#4B9CFF',
    floatDuration: '5.4s',
    floatDelay: '0.6s',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    layer: 'Web Runtime',
    summary: 'Modern ES workflows, interactive DOM logic, WebSocket clients, and Node services.',
    Icon: SiJavascript,
    brandColor: '#F7DF1E',
    floatDuration: '6.4s',
    floatDelay: '1.1s',
  },
  {
    id: 'python',
    name: 'Python',
    layer: 'AI & Automation',
    summary: 'AI experimentation, rapid scripting, and backend data workflow prototypes.',
    Icon: SiPython,
    brandColor: '#6BA8DC',
    floatDuration: '5.6s',
    floatDelay: '0.3s',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    layer: 'Relational Data',
    summary: 'Structured schema modeling, relational constraints, and dependable persistence.',
    Icon: SiPostgresql,
    brandColor: '#73A6E8',
    floatDuration: '6.2s',
    floatDelay: '0.9s',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    layer: 'Relational Data',
    summary: 'Normalized academic ERP ledgers, internship tracking tables, and booking records.',
    Icon: SiMysql,
    brandColor: '#56B9D0',
    floatDuration: '5.0s',
    floatDelay: '0.5s',
  },
  {
    id: 'docker',
    name: 'Docker',
    layer: 'Containers',
    summary: 'Reproducible service environments and portable containerized delivery.',
    Icon: SiDocker,
    brandColor: '#4BA8F5',
    floatDuration: '6.0s',
    floatDelay: '0.7s',
  },
  {
    id: 'git',
    name: 'Git',
    layer: 'Version Control',
    summary: 'Disciplined branching, clean commit history, and collaborative pull requests.',
    Icon: SiGit,
    brandColor: '#F35B40',
    floatDuration: '5.3s',
    floatDelay: '1.2s',
  },
  {
    id: 'github',
    name: 'GitHub',
    layer: 'Collaboration & CI',
    summary: 'Repository management, code review automation, and SecurePR workflows.',
    Icon: SiGithub,
    brandColor: '#F6EEDF',
    floatDuration: '5.8s',
    floatDelay: '0.1s',
  },
  {
    id: 'aws',
    name: 'AWS',
    layer: 'Cloud Infrastructure',
    summary: 'Cloud-native hosting foundations, scalable deployment workflows, and tooling.',
    Icon: FaAws,
    brandColor: '#FFAC33',
    floatDuration: '6.5s',
    floatDelay: '1.0s',
  },
];

interface TechEcosystemProps {
  reducedMotion: boolean;
}

export function TechEcosystem({ reducedMotion }: TechEcosystemProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeTech, setActiveTech] = useState<TechLogoEntry>(OFFICIAL_TECH_LOGOS[0]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-tech-entrance]', {
        opacity: 0,
        y: 20,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const ActiveIcon = activeTech.Icon;
  const marqueeItems = [...OFFICIAL_TECH_LOGOS, ...OFFICIAL_TECH_LOGOS];

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Compact rounded burgundy-cream interactive technology inspector */}
      <div
        data-tech-entrance
        className="burgundy-surface rounded-2xl p-6 sm:p-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          {/* Active Technology Spotlight */}
          <div className="lg:col-span-5 flex items-start gap-4 lg:pr-6 lg:border-r lg:border-[#F6EEDF]/14">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#F6EEDF]/24 bg-[#22060E] transition-all duration-300">
              <ActiveIcon
                className="h-7 w-7"
                style={{ color: activeTech.brandColor }}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="font-display text-3xl font-extrabold tracking-[0.02em] text-[#F6EEDF]">
                  {activeTech.name}
                </h3>
                <span className="font-mono-tabular text-[11px] font-semibold text-[#E8CCA0]">
                  {activeTech.layer}
                </span>
              </div>
              <p className="mt-2 text-sm leading-[1.68] text-[#DECDBB]">
                {activeTech.summary}
              </p>
            </div>
          </div>

          {/* 13 Interactive Official SVG Logo Tiles */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2.5">
              {OFFICIAL_TECH_LOGOS.map((item) => {
                const Icon = item.Icon;
                const isSelected = activeTech.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setActiveTech(item)}
                    onFocus={() => setActiveTech(item)}
                    onClick={() => setActiveTech(item)}
                    aria-label={`Inspect ${item.name}`}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-center justify-center gap-1.5 min-h-[68px] p-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                      reducedMotion ? '' : 'animate-tech-float'
                    } ${
                      isSelected
                        ? 'apple-glass-primary scale-[1.04]'
                        : 'border-[#F6EEDF]/14 bg-[#22060E]/60 hover:bg-[#491223]/70 hover:border-[#F6EEDF]/32 hover:scale-[1.04]'
                    }`}
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            animationDuration: item.floatDuration,
                            animationDelay: item.floatDelay,
                          }
                    }
                  >
                    <Icon
                      className="h-5 w-5 transition-transform duration-200 group-hover:scale-110"
                      style={{ color: item.brandColor }}
                    />
                    <span className="text-[10px] font-medium text-[#DECDBB] group-hover:text-[#F6EEDF] truncate max-w-full">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Single sleek horizontal official logo marquee */}
      <div
        data-tech-entrance
        className="marquee-track relative overflow-hidden py-2"
        aria-label="Core engineering technologies marquee"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#2B0812] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#2B0812] to-transparent"
        />

        <div
          className={`flex w-max items-center gap-3.5 ${
            reducedMotion ? 'flex-wrap w-full justify-center' : 'animate-marquee-left'
          }`}
        >
          {(reducedMotion ? OFFICIAL_TECH_LOGOS : marqueeItems).map((item, idx) => {
            const Icon = item.Icon;
            return (
              <button
                key={`marquee-${item.id}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveTech(item)}
                onClick={() => setActiveTech(item)}
                className="apple-glass-secondary group inline-flex items-center gap-2.5 min-h-[42px] px-4 py-2 rounded-full whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Icon
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                  style={{ color: item.brandColor }}
                  aria-hidden="true"
                />
                <span className="text-xs font-medium text-[#F6EEDF]">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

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
    summary: 'Primary backend language for Spring Boot services, ERP architectures, and DSA mastery.',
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
    brandColor: '#F6F8FB',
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
    brandColor: '#F6F8FB',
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

const INNER_ORBIT = OFFICIAL_TECH_LOGOS.slice(0, 5);
const OUTER_ORBIT = OFFICIAL_TECH_LOGOS.slice(5, 13);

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
        y: 22,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const ActiveIcon = activeTech.Icon;
  const rowOne = [...OFFICIAL_TECH_LOGOS, ...OFFICIAL_TECH_LOGOS];
  const rowTwoBase = [...OFFICIAL_TECH_LOGOS.slice(6), ...OFFICIAL_TECH_LOGOS.slice(0, 6)];
  const rowTwo = [...rowTwoBase, ...rowTwoBase];

  return (
    <div ref={containerRef} className="mb-16 lg:mb-20 space-y-12">
      {/* Orbital Constellation + Official SVG Logo Matrix on Deep Obsidian Stage */}
      <div
        data-tech-entrance
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-[#C8D0DE]/18 bg-[#12151E] silver-glow-dark p-6 sm:p-8 lg:p-10"
      >
        {/* Left: Active Technology Spotlight & Interactive Floating Icons */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs text-[#9CA5B7] mb-4">
              <span className="font-mono-tabular font-semibold text-[#E2E7F0]">
                Technology Ecosystem
              </span>
              <span aria-hidden="true" className="text-[#586274]">·</span>
              <span>13 Core Platforms &amp; Runtimes</span>
            </div>

            {/* Active Tech Editorial Readout */}
            <div className="flex items-start gap-5 pb-6 border-b border-[#C8D0DE]/14">
              <div className="flex h-15 w-15 shrink-0 items-center justify-center border border-[#C8D0DE]/35 bg-[#0B0D13] silver-glow-dark transition-all duration-300">
                <ActiveIcon
                  className="h-7 w-7"
                  style={{ color: activeTech.brandColor }}
                  aria-hidden="true"
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="font-display text-2xl sm:text-[1.85rem] font-extrabold tracking-[-0.025em] text-[#F6F8FB]">
                    {activeTech.name}
                  </h3>
                  <span className="font-mono-tabular text-xs font-semibold text-[#A2ABB9]">
                    {activeTech.layer}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-[1.7] text-[#C8D0DE] max-w-[52ch]">
                  {activeTech.summary}
                </p>
              </div>
            </div>
          </div>

          {/* Floating interactive official SVG icons */}
          <div className="mt-7">
            <p className="font-mono-tabular text-[11px] text-[#8E97A8] mb-4">
              Select or hover an icon to inspect its architectural role
            </p>
            <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-7 gap-2.5 sm:gap-3">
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
                    className={`group relative flex flex-col items-center justify-center gap-1.5 min-h-[70px] p-2.5 border transition-all duration-200 cursor-pointer ${
                      reducedMotion ? '' : 'animate-tech-float'
                    } ${
                      isSelected
                        ? 'border-[#E2E7F0]/75 bg-[#1B202C] silver-glow-dark-strong scale-[1.05]'
                        : 'border-[#C8D0DE]/14 bg-[#0D1017] hover:bg-[#171C27] hover:border-[#C8D0DE]/45 hover:scale-[1.05]'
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
                      className="h-5 w-5 transition-transform duration-200 group-hover:scale-115"
                      style={{ color: item.brandColor }}
                    />
                    <span className="text-[10px] font-semibold tracking-[0.01em] text-[#C8D0DE] group-hover:text-white truncate max-w-full">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Single-Color Luminous Silver Orbital Motion Stage */}
        <div className="lg:col-span-5 flex items-center justify-center py-4">
          <div
            className="orbit-stage relative h-[290px] w-[290px] sm:h-[345px] sm:w-[345px] flex items-center justify-center select-none"
            aria-label="Interactive orbital technology diagram"
          >
            {/* Pure silver luminous halo behind orbital rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full blur-[48px] opacity-65"
              style={{
                background:
                  'radial-gradient(circle, rgba(226, 232, 244, 0.22) 0%, rgba(154, 163, 180, 0.1) 52%, transparent 76%)',
              }}
            />

            {/* Outer silver orbital ring (8 nodes) */}
            <div
              className={`absolute inset-2 rounded-full border border-[#C8D0DE]/25 ${
                reducedMotion ? '' : 'orbit-ring-slow'
              }`}
            >
              {OUTER_ORBIT.map((item, idx) => {
                const Icon = item.Icon;
                const angle = (idx / OUTER_ORBIT.length) * Math.PI * 2;
                const x = 50 + Math.cos(angle) * 50;
                const y = 50 + Math.sin(angle) * 50;
                const isSelected = activeTech.id === item.id;
                return (
                  <div
                    key={item.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveTech(item)}
                      onClick={() => setActiveTech(item)}
                      aria-label={item.name}
                      className={`flex h-10 w-10 items-center justify-center rounded-full border bg-[#0E1118] transition-all duration-200 cursor-pointer ${
                        reducedMotion ? '' : 'orbit-ring-counter-slow'
                      } ${
                        isSelected
                          ? 'border-[#F6F8FB] scale-115 silver-glow-dark-strong'
                          : 'border-[#C8D0DE]/30 hover:border-[#E2E7F0] hover:scale-115 silver-glow-dark'
                      }`}
                      style={{ color: item.brandColor }}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Inner silver orbital ring (5 nodes) */}
            <div
              className={`absolute inset-[68px] sm:inset-[80px] rounded-full border border-[#C8D0DE]/30 ${
                reducedMotion ? '' : 'orbit-ring-med'
              }`}
            >
              {INNER_ORBIT.map((item, idx) => {
                const Icon = item.Icon;
                const angle = (idx / INNER_ORBIT.length) * Math.PI * 2 - Math.PI / 2;
                const x = 50 + Math.cos(angle) * 50;
                const y = 50 + Math.sin(angle) * 50;
                const isSelected = activeTech.id === item.id;
                return (
                  <div
                    key={item.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${x.toFixed(2)}%`, top: `${y.toFixed(2)}%` }}
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setActiveTech(item)}
                      onClick={() => setActiveTech(item)}
                      aria-label={item.name}
                      className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border bg-[#0E1118] transition-all duration-200 cursor-pointer ${
                        reducedMotion ? '' : 'orbit-ring-counter-med'
                      } ${
                        isSelected
                          ? 'border-[#F6F8FB] scale-115 silver-glow-dark-strong'
                          : 'border-[#C8D0DE]/35 hover:border-[#E2E7F0] hover:scale-115 silver-glow-dark'
                      }`}
                      style={{ color: item.brandColor }}
                    >
                      <Icon className="h-4 w-4" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Center luminous silver-rimmed obsidian hub */}
            <div className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 flex-col items-center justify-center rounded-full border border-[#D4DAE5]/60 bg-[#0B0D13] text-center silver-glow-dark-strong transition-all duration-300">
              <ActiveIcon
                className="h-6 w-6"
                style={{ color: activeTech.brandColor }}
                aria-hidden="true"
              />
              <span className="mt-1.5 font-mono-tabular text-[9px] font-semibold tracking-[0.06em] text-[#F6F8FB] max-w-[72px] truncate">
                {activeTech.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Dual-Speed Infinite Horizontal Logo Marquee */}
      <div
        data-tech-entrance
        className="marquee-track relative overflow-hidden border-y border-[#C8D0DE]/14 py-5 space-y-4"
        aria-label="Core engineering technologies marquee"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#0B0D13] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#0B0D13] to-transparent"
        />

        {/* Track 1 */}
        <div
          className={`flex w-max items-center gap-4 ${
            reducedMotion ? 'flex-wrap w-full justify-center' : 'animate-marquee-left'
          }`}
        >
          {(reducedMotion ? OFFICIAL_TECH_LOGOS : rowOne).map((item, idx) => {
            const Icon = item.Icon;
            return (
              <button
                key={`row1-${item.id}-${idx}`}
                type="button"
                onMouseEnter={() => setActiveTech(item)}
                onClick={() => setActiveTech(item)}
                className="group inline-flex items-center gap-3 min-h-[44px] px-4 py-2 border border-[#C8D0DE]/18 bg-[#12151E] hover:border-[#E2E7F0]/55 hover:bg-[#191E2A] silver-glow-dark transition-all duration-200 hover:scale-[1.04] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Icon
                  className="h-4 w-4 transition-transform duration-200 group-hover:scale-115"
                  style={{ color: item.brandColor }}
                  aria-hidden="true"
                />
                <span className="text-xs sm:text-[13px] font-semibold text-[#F6F8FB] transition-colors">
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Track 2 */}
        {!reducedMotion && (
          <div className="flex w-max items-center gap-4 animate-marquee-right">
            {rowTwo.map((item, idx) => {
              const Icon = item.Icon;
              return (
                <button
                  key={`row2-${item.id}-${idx}`}
                  type="button"
                  onMouseEnter={() => setActiveTech(item)}
                  onClick={() => setActiveTech(item)}
                  className="group inline-flex items-center gap-3 min-h-[44px] px-4 py-2 border border-[#C8D0DE]/12 bg-[#0F1219] hover:border-[#E2E7F0]/45 hover:bg-[#171C27] transition-all duration-200 hover:scale-[1.04] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Icon
                    className="h-4 w-4 transition-transform duration-200 group-hover:scale-115"
                    style={{ color: item.brandColor }}
                    aria-hidden="true"
                  />
                  <span className="text-xs sm:text-[13px] font-medium text-[#C8D0DE] group-hover:text-white transition-colors">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

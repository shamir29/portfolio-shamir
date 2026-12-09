import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Printer,
  X,
} from 'lucide-react';
import {
  JOURNEY_CONTENT,
  MILESTONES,
  PORTFOLIO_PROFILE,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolio';

interface RecruiterDrawerProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  reducedMotion: boolean;
}

export function RecruiterDrawer({
  open,
  onClose,
  onSelectProject,
  reducedMotion,
}: RecruiterDrawerProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!open) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  const handlePrintResume = () => {
    window.print();
  };

  const educationItems = MILESTONES.filter((m) => m.category === 'Education');
  const certItems = MILESTONES.filter((m) => m.category === 'Certification');

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="recruiter-drawer-title"
          className="no-print fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#111318]/45 backdrop-blur-sm"
          />

          {/* Executive Dossier Panel */}
          <motion.aside
            initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[740px] h-full bg-[#E5E8EF] border-l border-[#090B10]/16 shadow-[-20px_0_56px_rgba(9,11,16,0.22)] flex flex-col overflow-hidden text-[#090B10]"
          >
            {/* Sticky High-Contrast Obsidian Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-[#C8D0DE]/16 flex items-center justify-between gap-4 bg-[#0B0D13] text-[#F6F8FB]">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#9CA5B7]">
                  Recruiter View · Executive Dossier
                </p>
                <h2
                  id="recruiter-drawer-title"
                  className="font-display text-xl sm:text-2xl font-extrabold text-[#F6F8FB] mt-0.5"
                >
                  {PORTFOLIO_PROFILE.legalName}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Recruiter View"
                className="inline-flex items-center justify-center w-10 h-10 bg-[#141822] border border-[#C8D0DE]/25 hover:border-[#F6F8FB]/60 text-[#F6F8FB] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-9">
              {/* Identity & Immediate Actions */}
              <div className="pb-7 border-b border-[#111318]/12">
                <p className="text-sm font-medium text-[#242833]">
                  {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.location}
                </p>
                <p className="mt-2 text-xs text-[#5D6473] font-mono-tabular">
                  {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.phone}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={PORTFOLIO_PROFILE.resumePdfPath}
                    download={PORTFOLIO_PROFILE.resumeFileName}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-[#F4F6F9] bg-[#14171F] hover:bg-[#232836] silver-glow transition-all whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={handlePrintResume}
                    className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 text-xs font-semibold text-[#111318] bg-[#F4F6F9] border border-[#111318]/18 hover:border-[#7C8494] silver-glow transition-all whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#5D6473]" />
                    <span>Print Summary Sheet</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] px-3.5 py-2 text-xs font-semibold text-[#3C424F] bg-[#F4F6F9] border border-[#111318]/16 hover:border-[#111318]/45 hover:text-[#111318] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Direct profile links */}
                <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#3C424F]">
                  {[
                    { label: 'LinkedIn', href: PORTFOLIO_PROFILE.links.linkedin },
                    { label: 'GitHub', href: PORTFOLIO_PROFILE.links.github },
                    {
                      label: `LeetCode (${PORTFOLIO_PROFILE.codingStats.leetcodeSolved})`,
                      href: PORTFOLIO_PROFILE.links.leetcode,
                    },
                    {
                      label: `SkillRack (${PORTFOLIO_PROFILE.codingStats.skillrackSolved})`,
                      href: PORTFOLIO_PROFILE.links.skillrack,
                    },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[#111318] underline underline-offset-4 decoration-[#7C8494]/50 hover:decoration-[#111318] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Technical Skills Matrix */}
              <section>
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B7382] mb-4">
                  Technical Capabilities
                </h3>
                <dl className="divide-y divide-[#111318]/10 border-y border-[#111318]/12 bg-[#F4F6F9]/75 px-4 text-sm">
                  {[
                    {
                      label: 'Languages',
                      value: 'Java · TypeScript · JavaScript · Python · C++',
                    },
                    {
                      label: 'Backend & AI',
                      value:
                        'Spring Boot · Node.js · Express.js · REST APIs · JWT Auth · WebSockets · Gemini API · Semgrep',
                    },
                    {
                      label: 'Frontend',
                      value: 'React · Next.js · Tailwind CSS · HTML · CSS',
                    },
                    {
                      label: 'Databases',
                      value: 'MySQL · PostgreSQL · MongoDB · SQL',
                    },
                    {
                      label: 'Tools & Cloud',
                      value: 'Git · GitHub · Docker · AWS · Postman · Vercel · MongoDB Compass',
                    },
                    {
                      label: 'Core CS',
                      value: 'OOPS · DBMS · Computer Networks · DSA (430+ Solved) · OS · System Design',
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-3 text-xs font-semibold text-[#5D6473]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-9 text-[13px] text-[#242833]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Selected Productions Quick Scan */}
              <section>
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B7382] mb-4">
                  Selected Productions ({PROJECTS.length})
                </h3>
                <div className="divide-y divide-[#111318]/12 border-y border-[#111318]/12">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-mono-tabular text-xs font-semibold text-[#6B7382]">
                            {project.index}
                          </span>
                          <h4 className="font-display text-base font-extrabold text-[#111318]">
                            {project.title}
                          </h4>
                          {project.timeframe && (
                            <span className="font-mono-tabular text-[11px] text-[#6B7382]">
                              · {project.timeframe}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-[1.64] text-[#4B515E]">
                          {project.summary}
                        </p>
                        <p className="mt-2 text-[11px] font-medium text-[#3C424F]">
                          {project.techStack.join(' · ')}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#111318] hover:text-[#4B515E] underline underline-offset-4 decoration-[#7C8494]/60 whitespace-nowrap shrink-0 self-start cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Internships */}
              <section>
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B7382] mb-4">
                  Internship Experience
                </h3>
                <div className="divide-y divide-[#111318]/12 border-y border-[#111318]/12">
                  {JOURNEY_CONTENT.internships.map((intern) => (
                    <div key={`${intern.company}-${intern.period}`} className="py-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-base font-extrabold text-[#111318]">
                          {intern.role} — {intern.company}
                        </h4>
                        <span className="font-mono-tabular text-xs font-semibold text-[#6B7382] shrink-0">
                          {intern.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-[1.64] text-[#4B515E]">
                        {intern.highlights.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education & Certifications */}
              <section className="grid grid-cols-1 sm:grid-cols-2 gap-8 pb-4">
                <div>
                  <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B7382] mb-3">
                    Education
                  </h3>
                  <div className="space-y-4">
                    {educationItems.map((edu) => (
                      <div key={edu.id}>
                        <p className="text-sm font-bold text-[#111318]">
                          {edu.organization}
                        </p>
                        <p className="text-xs text-[#4B515E] mt-0.5">
                          {edu.title} · <span className="font-mono-tabular">{edu.period}</span>
                          {edu.metric ? ` · ${edu.metric}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] uppercase text-[#6B7382] mb-3">
                    Certifications &amp; Coding
                  </h3>
                  <div className="space-y-4">
                    {certItems.map((cert) => (
                      <div key={cert.id}>
                        <p className="text-sm font-bold text-[#111318]">{cert.title}</p>
                        <p className="text-xs text-[#4B515E] mt-0.5">
                          {cert.organization} ·{' '}
                          <span className="font-mono-tabular">{cert.period}</span>
                        </p>
                      </div>
                    ))}
                    <div>
                      <p className="text-sm font-bold text-[#111318]">
                        430+ Problems Solved
                      </p>
                      <p className="text-xs text-[#4B515E] mt-0.5">
                        LeetCode (70+) &amp; SkillRack (368+)
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

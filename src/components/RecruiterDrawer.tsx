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
            className="absolute inset-0 bg-[#1B040B]/75 backdrop-blur-sm"
          />

          {/* Executive Dossier Panel */}
          <motion.aside
            initial={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[720px] h-full bg-gradient-to-b from-[#330916] via-[#2B0812] to-[#21050D] border-l border-[#F6EEDF]/16 shadow-[-24px_0_64px_rgba(12,2,5,0.85)] flex flex-col overflow-hidden text-[#F6EEDF]"
          >
            {/* Sticky Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-[#F6EEDF]/14 flex items-center justify-between gap-4 bg-[#260710]/95">
              <div>
                <p className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0]">
                  Recruiter View · Executive Dossier
                </p>
                <h2
                  id="recruiter-drawer-title"
                  className="font-display text-3xl font-extrabold tracking-[0.02em] text-[#F6EEDF] mt-0.5"
                >
                  {PORTFOLIO_PROFILE.legalName}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Recruiter View"
                className="apple-glass-secondary inline-flex items-center justify-center w-10 h-10 rounded-full cursor-pointer shrink-0"
              >
                <X className="w-4 h-4 text-[#E8CCA0]" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-7 space-y-7">
              {/* Identity & Immediate Actions */}
              <div className="burgundy-surface-warm rounded-2xl p-5 sm:p-6">
                <p className="text-sm font-semibold text-[#F6EEDF]">
                  {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.location}
                </p>
                <p className="mt-1.5 text-xs text-[#DECDBB] font-mono-tabular">
                  {PORTFOLIO_PROFILE.email} · {PORTFOLIO_PROFILE.phone}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={PORTFOLIO_PROFILE.resumePdfPath}
                    download={PORTFOLIO_PROFILE.resumeFileName}
                    className="apple-glass-primary inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <Download className="w-3.5 h-3.5 text-[#E8CCA0]" />
                    <span>Download Resume PDF</span>
                  </a>

                  <button
                    type="button"
                    onClick={handlePrintResume}
                    className="apple-glass-secondary inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#E8CCA0]" />
                    <span>Print Summary</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="apple-glass-secondary inline-flex items-center justify-center gap-1.5 min-h-[42px] px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E8CCA0]" />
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
                <div className="mt-5 pt-4 border-t border-[#F6EEDF]/14 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#DECDBB]">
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
                      className="inline-flex items-center gap-1 hover:text-[#F6EEDF] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-[#E8CCA0]" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Technical Skills Matrix */}
              <section className="burgundy-surface rounded-2xl p-5 sm:p-6">
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-4">
                  Technical Capabilities
                </h3>
                <dl className="divide-y divide-[#F6EEDF]/12 text-sm">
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
                      value: `OOPS · DBMS · CN · DSA (${PORTFOLIO_PROFILE.codingStats.totalSolved} Solved) · OS · System Design`,
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                    >
                      <dt className="sm:col-span-3 text-xs font-semibold text-[#E8CCA0]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-9 text-xs leading-[1.6] text-[#F6EEDF]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              {/* Selected Productions Quick Scan */}
              <section className="burgundy-surface rounded-2xl p-5 sm:p-6">
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-4">
                  Selected Productions ({PROJECTS.length})
                </h3>
                <div className="divide-y divide-[#F6EEDF]/12">
                  {PROJECTS.map((project) => (
                    <div
                      key={project.id}
                      className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                          <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0]">
                            {project.index}
                          </span>
                          <h4 className="font-display text-xl font-bold tracking-[0.02em] text-[#F6EEDF]">
                            {project.title}
                          </h4>
                          {project.timeframe && (
                            <span className="font-mono-tabular text-[11px] text-[#DECDBB]">
                              · {project.timeframe}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-[1.6] text-[#DECDBB]">
                          {project.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProject(project);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#E8CCA0] hover:text-[#F6EEDF] whitespace-nowrap shrink-0 self-start cursor-pointer"
                      >
                        <span>Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Internships */}
              <section className="burgundy-surface rounded-2xl p-5 sm:p-6">
                <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-4">
                  Internship Experience
                </h3>
                <div className="divide-y divide-[#F6EEDF]/12">
                  {JOURNEY_CONTENT.internships.map((intern) => (
                    <div key={`${intern.company}-${intern.period}`} className="py-3.5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-display text-xl font-bold tracking-[0.02em] text-[#F6EEDF]">
                          {intern.role} — {intern.company}
                        </h4>
                        <span className="font-mono-tabular text-xs font-semibold text-[#E8CCA0] shrink-0">
                          {intern.period}
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-xs leading-[1.6] text-[#DECDBB]">
                        {intern.highlights.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* Education & Certifications */}
              <section className="burgundy-surface rounded-2xl p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-3">
                    Education
                  </h3>
                  <div className="space-y-3.5">
                    {educationItems.map((edu) => (
                      <div key={edu.id}>
                        <p className="text-xs font-semibold text-[#F6EEDF]">
                          {edu.organization}
                        </p>
                        <p className="text-xs text-[#DECDBB] mt-0.5">
                          {edu.title} · <span className="font-mono-tabular">{edu.period}</span>
                          {edu.metric ? ` · ${edu.metric}` : ''}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono-tabular text-[11px] font-semibold tracking-[0.12em] text-[#E8CCA0] mb-3">
                    Certifications &amp; Coding
                  </h3>
                  <div className="space-y-3.5">
                    {certItems.map((cert) => (
                      <div key={cert.id}>
                        <p className="text-xs font-semibold text-[#F6EEDF]">{cert.title}</p>
                        <p className="text-xs text-[#DECDBB] mt-0.5">
                          {cert.organization} ·{' '}
                          <span className="font-mono-tabular">{cert.period}</span>
                        </p>
                      </div>
                    ))}
                    <div>
                      <p className="text-xs font-semibold text-[#E8CCA0]">
                        {PORTFOLIO_PROFILE.codingStats.totalSolved} Problems Solved
                      </p>
                      <p className="text-xs text-[#DECDBB] mt-0.5">
                        LeetCode ({PORTFOLIO_PROFILE.codingStats.leetcodeSolved}) &amp; SkillRack ({PORTFOLIO_PROFILE.codingStats.skillrackSolved})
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

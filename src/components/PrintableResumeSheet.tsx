import {
  JOURNEY_CONTENT,
  MILESTONES,
  PORTFOLIO_PROFILE,
  PROJECTS,
} from '../data/portfolio';

/**
 * Clean monochrome ATS-friendly resume view shown exclusively when printing (window.print()).
 */
export function PrintableResumeSheet() {
  const education = MILESTONES.filter((m) => m.category === 'Education');
  const certifications = MILESTONES.filter((m) => m.category === 'Certification');

  return (
    <div className="hidden print-only-resume text-[#09090B] font-sans leading-relaxed">
      <header className="pb-4 border-b border-black/20 mb-5">
        <h1 className="text-2xl font-bold tracking-tight">
          {PORTFOLIO_PROFILE.legalName}
        </h1>
        <p className="text-sm mt-0.5">
          {PORTFOLIO_PROFILE.title} · {PORTFOLIO_PROFILE.location}
        </p>
        <p className="text-xs mt-1.5">
          Email: {PORTFOLIO_PROFILE.email} · Phone: {PORTFOLIO_PROFILE.phone} · GitHub:{' '}
          {PORTFOLIO_PROFILE.links.github} · LinkedIn: {PORTFOLIO_PROFILE.links.linkedin}
        </p>
      </header>

      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          Education
        </h2>
        <div className="space-y-1.5 text-xs">
          {education.map((edu) => (
            <div key={edu.id} className="flex justify-between gap-4">
              <span>
                <strong>{edu.organization}</strong> — {edu.title}
                {edu.metric ? ` (${edu.metric})` : ''}
              </span>
              <span className="shrink-0">{edu.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          Internship Experience
        </h2>
        <div className="space-y-2.5 text-xs">
          {JOURNEY_CONTENT.internships.map((intern) => (
            <div key={`${intern.company}-${intern.period}`}>
              <div className="flex justify-between gap-4">
                <strong>
                  {intern.role} — {intern.company}
                </strong>
                <span>{intern.period}</span>
              </div>
              <ul className="list-disc pl-4 mt-1 space-y-0.5">
                {intern.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          Selected Projects
        </h2>
        <div className="space-y-2.5 text-xs">
          {PROJECTS.map((project) => (
            <div key={project.id}>
              <div className="flex justify-between gap-4">
                <strong>{project.title}</strong>
                <span>{project.timeframe ?? project.category}</span>
              </div>
              <p className="text-[11px] opacity-80">
                Stack: {project.techStack.join(', ')}
              </p>
              <p className="mt-0.5">{project.summary}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          Technical Skills &amp; Core Concepts
        </h2>
        <div className="text-xs space-y-1">
          <p>
            <strong>Languages:</strong> Java, TypeScript, JavaScript, Python, C++
          </p>
          <p>
            <strong>Frameworks &amp; AI:</strong> Spring Boot, React, Next.js, Node.js,
            Express.js, Tailwind CSS, Gemini API, Semgrep, JWT Auth, WebSockets
          </p>
          <p>
            <strong>Databases &amp; Tools:</strong> MySQL, PostgreSQL, MongoDB, Git, GitHub,
            Docker, AWS, Postman, Vercel
          </p>
          <p>
            <strong>Core Concepts:</strong> OOPS, DBMS, Computer Networks, DSA, Operating
            Systems, System Design
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider border-b border-black/15 pb-1 mb-2">
          Achievements &amp; Certifications
        </h2>
        <ul className="list-disc pl-4 text-xs space-y-0.5">
          <li>
            Solved 510+ coding problems across LeetCode (150+) and SkillRack (368+).
          </li>
          {certifications.map((cert) => (
            <li key={cert.id}>
              {cert.title} — {cert.organization} ({cert.period})
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

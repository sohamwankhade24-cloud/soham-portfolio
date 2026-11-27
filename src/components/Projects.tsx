import { useState, MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/projects';
import { SectionHeading } from './SectionHeading';

function ProjectVisual({ theme }: { theme: ProjectItem['visualTheme'] }) {
  if (theme === 'ev') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-cyan-400/15 bg-gradient-to-br from-[#061427] via-[#071a30] to-[#040916] p-5">
        <div className="bg-cyber-grid absolute inset-0 opacity-60" />
        <svg
          viewBox="0 0 400 150"
          className="relative z-10 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="evPulse" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.2" />
              <stop offset="50%" stopColor="#22d3ee" stopOpacity="1" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {/* Charging bay grid */}
          <rect x="20" y="24" width="88" height="102" rx="12" fill="rgba(15,23,42,0.85)" stroke="rgba(34,211,238,0.35)" />
          <rect x="34" y="40" width="60" height="10" rx="5" fill="rgba(34,211,238,0.2)" />
          <rect x="34" y="40" width="48" height="10" rx="5" fill="#22d3ee" />
          <rect x="34" y="62" width="60" height="8" rx="4" fill="rgba(59,130,246,0.22)" />
          <rect x="34" y="62" width="38" height="8" rx="4" fill="#60a5fa" />
          <rect x="34" y="82" width="60" height="8" rx="4" fill="rgba(139,92,246,0.22)" />
          <rect x="34" y="82" width="54" height="8" rx="4" fill="#a78bfa" />
          <text x="34" y="112" fill="#94a3b8" fontSize="10" fontFamily="monospace">
            FLEET PRIORITY
          </text>

          {/* Energy pulse waveform */}
          <path
            d="M 122 80 L 165 80 L 182 44 L 200 108 L 218 56 L 236 88 L 252 80 L 288 80"
            fill="none"
            stroke="url(#evPulse)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* EV Depot Node */}
          <circle cx="332" cy="75" r="40" fill="rgba(34,211,238,0.08)" stroke="rgba(34,211,238,0.4)" strokeWidth="1.5" />
          <circle cx="332" cy="75" r="27" fill="none" stroke="rgba(59,130,246,0.35)" strokeDasharray="4 4" />
          <polygon points="336,53 319,78 331,78 326,98 346,72 334,72" fill="#22d3ee" />
        </svg>
        <span className="absolute right-4 bottom-3 rounded-md border border-cyan-400/30 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
          EV FLEET CONCEPT
        </span>
      </div>
    );
  }

  if (theme === 'agri') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-cyan-400/15 bg-gradient-to-br from-[#071821] via-[#0a1628] to-[#040916] p-5">
        <div className="bg-cyber-grid absolute inset-0 opacity-50" />
        <svg viewBox="0 0 400 150" className="relative z-10 h-full w-full" aria-hidden="true">
          {/* Farm node to Market node bridge */}
          <circle cx="78" cy="76" r="34" fill="rgba(16,185,129,0.12)" stroke="rgba(52,211,153,0.45)" strokeWidth="1.5" />
          <text x="78" y="80" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace">
            FARM
          </text>

          <path
            d="M 118 76 C 170 28, 230 28, 282 76"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <path
            d="M 118 76 C 170 116, 230 116, 282 76"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.5"
            strokeOpacity="0.6"
          />
          <rect x="166" y="58" width="68" height="24" rx="6" fill="rgba(15,23,42,0.9)" stroke="rgba(34,211,238,0.4)" />
          <text x="200" y="74" textAnchor="middle" fill="#22d3ee" fontSize="10" fontFamily="monospace">
            PRICE SYNC
          </text>

          <circle cx="322" cy="76" r="34" fill="rgba(34,211,238,0.12)" stroke="rgba(34,211,238,0.45)" strokeWidth="1.5" />
          <text x="322" y="80" textAnchor="middle" fill="#67e8f9" fontSize="11" fontFamily="monospace">
            BUYER
          </text>
        </svg>
        <span className="absolute right-4 bottom-3 rounded-md border border-emerald-400/30 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          MARKETPLACE BRIDGE
        </span>
      </div>
    );
  }

  if (theme === 'portfolio') {
    return (
      <div className="relative h-44 w-full overflow-hidden border-b border-cyan-400/15 bg-gradient-to-br from-[#081327] via-[#0c142a] to-[#050814] p-5">
        <div className="bg-cyber-grid absolute inset-0 opacity-60" />
        <div className="relative z-10 mx-auto flex h-full max-w-xs flex-col justify-center rounded-xl border border-cyan-400/30 bg-slate-950/85 p-3.5 shadow-lg">
          <div className="mb-2.5 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-cyan-400/80" />
            <span className="h-2 w-2 rounded-full bg-blue-400/80" />
            <span className="h-2 w-2 rounded-full bg-violet-400/80" />
            <span className="ml-2 font-mono text-[10px] text-slate-400">portfolio.tsx</span>
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div className="text-cyan-300">&lt;Portfolio owner=&quot;Soham&quot; /&gt;</div>
            <div className="text-slate-300">  sections: 6 verified</div>
            <div className="text-violet-300">  prs: [#61, #72..#81]</div>
          </div>
        </div>
        <span className="absolute right-4 bottom-3 rounded-md border border-cyan-400/30 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
          LIVE ARCHITECTURE
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-44 w-full overflow-hidden border-b border-cyan-400/15 bg-gradient-to-br from-[#120d26] via-[#0a1328] to-[#040814] p-5">
      <div className="bg-cyber-grid absolute inset-0 opacity-55" />
      <svg viewBox="0 0 400 150" className="relative z-10 h-full w-full" aria-hidden="true">
        {/* Base platform */}
        <rect x="70" y="114" width="90" height="14" rx="4" fill="rgba(139,92,246,0.28)" stroke="#a78bfa" />
        {/* Arm segments */}
        <line x1="115" y1="114" x2="178" y2="56" stroke="#22d3ee" strokeWidth="7" strokeLinecap="round" />
        <line x1="178" y1="56" x2="274" y2="66" stroke="#60a5fa" strokeWidth="6" strokeLinecap="round" />
        <line x1="274" y1="66" x2="314" y2="96" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" />
        {/* Joints */}
        <circle cx="115" cy="114" r="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
        <circle cx="178" cy="56" r="8" fill="#0f172a" stroke="#22d3ee" strokeWidth="2.5" />
        <circle cx="274" cy="66" r="7" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.5" />
        {/* Gripper */}
        <path d="M 310 92 L 328 96 M 312 100 L 325 110" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="absolute right-4 bottom-3 rounded-md border border-violet-400/30 bg-slate-950/80 px-2.5 py-0.5 font-mono text-[10px] text-violet-300">
        ROBOTICS HARDWARE LAB
      </span>
    </div>
  );
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 6, ry: px * 6 });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0 });

  const statusStyles: Record<ProjectItem['statusTone'], string> = {
    amber: 'border-amber-400/30 bg-amber-400/10 text-amber-200',
    cyan: 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200',
    violet: 'border-violet-400/35 bg-violet-400/12 text-violet-200',
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.2s ease-out',
      }}
      className="glass-panel glass-panel-hover flex flex-col overflow-hidden rounded-2xl"
    >
      <ProjectVisual theme={project.visualTheme} />

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-wider text-cyan-300/85">
              PROJECT {project.number}
            </span>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${statusStyles[project.statusTone]}`}
            >
              {project.status}
            </span>
          </div>

          <h3 className="mt-3 font-display text-xl font-bold text-white">
            {project.title}
          </h3>

          {project.tagline && (
            <p className="mt-1 font-mono text-xs text-cyan-300">{project.tagline}</p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-200">
            {project.description}
          </p>

          {project.individualContribution && (
            <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
              <div className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
                Individual Contribution
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {project.individualContribution}
              </p>
            </div>
          )}

          <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-900/50 p-3 text-xs leading-relaxed text-slate-300">
            <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              Development Status:{' '}
            </span>
            {project.statusNote}
          </div>
        </div>

        <div className="mt-5 space-y-4 border-t border-cyan-400/15 pt-4">
          {project.techStack && project.techStack.length > 0 ? (
            <div className="flex flex-wrap gap-1.5" aria-label="Verified technology stack">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 rounded-md border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                >
                  <Layers className="h-3 w-3" aria-hidden="true" />
                  {tech}
                </span>
              ))}
            </div>
          ) : (
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300/70" aria-hidden="true" />
              <span>Concept / hardware exploration — no unverified repo or stack claimed</span>
            </div>
          )}

          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>{link.label}</span>
                  {link.external && <ExternalLink className="h-3 w-3" aria-hidden="true" />}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 // Engineering & Concepts"
          title="Featured Projects"
          subtitle="Selected software, AI/concept, web, and robotics engineering work—documented transparently according to actual implementation status."
        />

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

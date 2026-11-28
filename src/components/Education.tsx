import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';
import { TIMELINE_ENTRIES } from '../data/education';
import { SectionHeading } from './SectionHeading';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Academic Foundation"
          title="Education & Achievements"
          subtitle="Academic credentials at NST alongside verified open-source and technical achievements."
        />

        <div className="relative ml-3 space-y-6 border-l border-cyan-400/25 pl-7 sm:ml-6 sm:pl-9">
          {TIMELINE_ENTRIES.map((entry, idx) => {
            const isEducation = entry.kind === 'Education';
            const Icon = isEducation ? GraduationCap : Award;

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline node */}
                <span
                  className={`absolute -left-[43px] top-6 flex h-8 w-8 items-center justify-center rounded-full border shadow-md sm:-left-[51px] ${
                    isEducation
                      ? 'border-cyan-400/60 bg-[#071527] text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.28)]'
                      : 'border-violet-400/50 bg-[#100d24] text-violet-300 shadow-[0_0_16px_rgba(139,92,246,0.24)]'
                  }`}
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] uppercase ${
                        isEducation
                          ? 'border-cyan-400/35 bg-cyan-400/12 text-cyan-200'
                          : 'border-violet-400/35 bg-violet-400/12 text-violet-200'
                      }`}
                    >
                      {entry.kind}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{entry.period}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold text-white sm:text-xl">
                    {entry.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-cyan-300">{entry.organization}</p>

                  <ul className="mt-4 space-y-2 text-sm text-slate-200">
                    {entry.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {entry.certificateImage && (
                    <div className="mt-4">
                      <a
                        href={entry.certificateImage}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block overflow-hidden rounded-xl border border-violet-400/30 bg-slate-900/60 transition-all duration-300 hover:border-violet-400/60 hover:shadow-[0_0_28px_rgba(139,92,246,0.22)]"
                        aria-label="View WorldQuant BRAIN Gold Certificate"
                      >
                        <img
                          src={entry.certificateImage}
                          alt="WorldQuant BRAIN Gold Certificate"
                          className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                          loading="lazy"
                        />
                        <p className="border-t border-violet-400/20 bg-violet-900/20 py-2 text-center font-mono text-[11px] text-violet-300">
                          🏆 Click to view certificate
                        </p>
                      </a>
                    </div>
                  )}

                  {entry.note && (
                    <p className="mt-3 border-t border-slate-800/80 pt-3 font-mono text-[11px] text-slate-400">
                      Note: {entry.note}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

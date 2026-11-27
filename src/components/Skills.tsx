import { motion } from 'framer-motion';
import { Code2, Cpu, ExternalLink, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import { SectionHeading } from './SectionHeading';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  languages: Code2,
  tools: Wrench,
  areas: Cpu,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // Capabilities & Evidence"
          title="Technical Skills"
          subtitle="Every listed skill is backed directly by verifiable repositories, coursework projects, or S&AI open-source pull requests."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-panel glass-panel-hover flex flex-col rounded-2xl p-6 sm:p-7"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400">{category.subtitle}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-xl border border-slate-800/90 bg-slate-950/55 p-4 transition-colors hover:border-cyan-400/25"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-cyan-200">
                          {skill.name}
                        </h4>
                        <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                          Verified Evidence
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {skill.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {skill.evidence.map((ev) => (
                          <a
                            key={`${skill.name}-${ev.label}`}
                            href={ev.href}
                            target={ev.external ? '_blank' : undefined}
                            rel={ev.external ? 'noopener noreferrer' : undefined}
                            className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/20 bg-cyan-400/8 px-2.5 py-1 font-mono text-[11px] text-cyan-300 transition hover:border-cyan-300/50 hover:bg-cyan-400/18 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                          >
                            <span>{ev.label}</span>
                            {ev.external && (
                              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                            )}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

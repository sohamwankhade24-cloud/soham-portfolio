import { motion } from 'framer-motion';
import { BookOpen, Compass, GraduationCap, Target, User } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const PROFILE_FACTS = [
  { label: 'Name', value: 'Soham Wankhade', icon: User },
  {
    label: 'Degree',
    value: 'B.Tech in Computer Science & Engineering (AI & ML)',
    icon: GraduationCap,
  },
  { label: 'Institution', value: 'NST', icon: BookOpen },
  { label: 'Academic Year', value: 'First Year • Expected Graduation: 2030', icon: Compass },
];

const TECHNICAL_INTERESTS = [
  'Open-Source Development',
  'Software Engineering',
  'Artificial Intelligence & Machine Learning',
  'Problem-Solving & Practical Systems',
];

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="01 // Profile" title="About Me" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Narrative & Objective */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
              I am Soham Wankhade, a first-year Computer Science and Engineering student
              specializing in Artificial Intelligence and Machine Learning at NST. I am
              developing my technical foundation in Python, software engineering, and
              AI-driven applications through academic coursework and practical projects. I
              am particularly interested in open-source development, problem-solving, and
              building practical technology solutions. My current goal is to strengthen
              my engineering skills and pursue opportunities in software development and
              AI/ML internships.
            </p>

            <div className="mt-7 border-t border-cyan-400/15 pt-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Target className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-wide text-cyan-300 uppercase">
                    Career Objective
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-300">
                    Strengthen core software engineering and AI/ML foundations through
                    coursework, real-world open-source pull requests, and practical
                    projects while preparing for software development and AI/ML internships.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-mono text-xs tracking-wider text-slate-400 uppercase">
                Technical Interests
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {TECHNICAL_INTERESTS.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-lg border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Structured Academic Metadata */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {PROFILE_FACTS.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="glass-panel glass-panel-hover flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="font-mono text-[11px] tracking-wider text-cyan-300/80 uppercase">
                    {label}
                  </div>
                  <div className="mt-1 font-display text-base font-semibold text-white">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

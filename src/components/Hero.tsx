import { ArrowDownRight, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { NeuralSphere } from './NeuralSphere';
import { GITHUB_PROFILE_URL } from '../data/contributions';

const HERO_INDICATORS = [
  'B.Tech CSE (AI & ML)',
  'NST',
  'First Year',
  'Class of 2030',
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Soham Wankhade.
            </span>
          </h1>

          <p className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl">
            Computer Science Engineer | AI &amp; ML Student | Developer
          </p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            I explore technology, software development, and artificial intelligence while
            building practical solutions through projects, experimentation, and
            open-source contributions.
          </p>

          {/* Info Indicators */}
          <div className="mt-7 flex flex-wrap gap-2.5" aria-label="Academic status indicators">
            {HERO_INDICATORS.map((item) => (
              <span
                key={item}
                className="rounded-lg border border-cyan-400/20 bg-slate-900/75 px-3 py-1.5 font-mono text-xs text-slate-200 shadow-sm"
              >
                {item}
              </span>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contributions"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.28)] transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_36px_rgba(34,211,238,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={GITHUB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/70 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>View GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Right Column — 3D Neural Sphere */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <NeuralSphere />
        </motion.div>
      </div>
    </section>
  );
}

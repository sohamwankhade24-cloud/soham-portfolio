import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, FolderGit2, GitPullRequest, Github } from 'lucide-react';
import {
  CONTRIBUTIONS,
  ContributionCategory,
  GITHUB_PROFILE_URL,
  SAI_REPO_URL,
} from '../data/contributions';
import { SectionHeading } from './SectionHeading';

const FILTERS: { id: ContributionCategory; label: string }[] = [
  { id: 'all', label: `All Pull Requests (${CONTRIBUTIONS.length})` },
  { id: 'typed-dispatch', label: 'Typed Tool Dispatch' },
  { id: 'config-validation', label: 'Config Validation' },
  { id: 'consent-capabilities', label: 'Consent & Capabilities' },
];

export function Contributions() {
  const [activeFilter, setActiveFilter] = useState<ContributionCategory>('all');

  const visibleContributions =
    activeFilter === 'all'
      ? CONTRIBUTIONS
      : CONTRIBUTIONS.filter((item) => item.category === activeFilter);

  return (
    <section id="contributions" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 // Verified S&AI Engineering"
          title="Open Source Contributions"
          subtitle="Contributing to real-world software engineering examples through S&AI projects."
        />

        {/* Repository & Dashboard Summary Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mb-8 rounded-2xl border-cyan-400/25 p-6 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/12 px-3 py-1 font-mono text-xs font-medium text-cyan-300">
                  <GitPullRequest className="h-3.5 w-3.5" aria-hidden="true" />
                  11 Submitted PRs (#61, #72–#81)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-200">
                  Status: Open on GitHub (Verified)
                </span>
              </div>
              <h3 className="font-display text-xl font-semibold text-white">
                S-AI-Projects / mcp-for-beginners
              </h3>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                All descriptions and technical rationales below are extracted directly from
                the submitted pull request diffs, Python standard-library labs, and unittest
                suites authored by{' '}
                <span className="font-mono text-cyan-300">@sohamwankhade24-cloud</span>.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={SAI_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(34,211,238,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_0_32px_rgba(34,211,238,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <FolderGit2 className="h-4 w-4" aria-hidden="true" />
                <span>S&amp;AI Repository</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={GITHUB_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/60 hover:bg-cyan-400/10 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github className="h-4 w-4 text-cyan-300" aria-hidden="true" />
                <span>My GitHub</span>
              </a>
            </div>
          </div>

          {/* Filter Pills */}
          <div
            className="mt-6 flex flex-wrap gap-2 border-t border-cyan-400/15 pt-5"
            role="tablist"
            aria-label="Filter S&AI pull requests by category"
          >
            {FILTERS.map((filter) => {
              const selected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`rounded-lg px-3.5 py-2 font-mono text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    selected
                      ? 'border border-cyan-400/45 bg-cyan-400/15 text-cyan-200 shadow-[0_0_14px_rgba(34,211,238,0.14)]'
                      : 'border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-cyan-400/25 hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Contribution Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleContributions.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
              className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                {/* Top Metadata Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-cyan-400/40 bg-cyan-400/15 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200">
                      {item.taskId}
                    </span>
                    <span className="rounded-md border border-blue-400/30 bg-blue-500/12 px-2.5 py-1 font-mono text-xs font-medium text-blue-200">
                      PR #{item.prNumber}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-200">
                      {item.status} PR
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {item.createdAt}
                    </span>
                  </div>
                </div>

                {/* Title & Lab Path */}
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] break-all text-slate-400">
                  {item.labPath}
                </p>

                {/* Technical Description */}
                <div className="mt-4 space-y-3">
                  <div>
                    <div className="font-mono text-[11px] tracking-wider text-cyan-300/85 uppercase">
                      Technical Description
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-200">
                      {item.description}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800/90 bg-slate-950/60 p-3.5">
                    <div className="font-mono text-[11px] tracking-wider text-violet-300 uppercase">
                      Technical Rationale
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-slate-300">
                      {item.rationale}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Row */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-cyan-400/15 pt-4">
                <div className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.verification}</span>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition hover:border-cyan-300/60 hover:bg-cyan-400/20 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>View Pull Request</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

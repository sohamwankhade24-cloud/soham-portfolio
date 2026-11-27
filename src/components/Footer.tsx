import { Github, Linkedin, Mail } from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/contributions';

export function Footer() {
  return (
    <footer className="border-t border-cyan-400/15 bg-[#03060f]/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <div className="font-display text-base font-semibold text-white">
            Soham Wankhade
          </div>
          <div className="mt-1 font-mono text-xs text-slate-400">
            CSE (AI &amp; ML) • NST • © 2026
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-slate-900/70 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="https://www.linkedin.com/feed/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-slate-900/70 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            href="mailto:sohamwankhade24@gmail.com"
            aria-label="Email Soham Wankhade"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-slate-900/70 text-slate-300 transition hover:border-cyan-300/60 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

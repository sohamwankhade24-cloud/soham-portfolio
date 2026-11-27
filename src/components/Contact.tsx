import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail } from 'lucide-react';
import { GITHUB_PROFILE_URL } from '../data/contributions';
import { SectionHeading } from './SectionHeading';

const EMAIL = 'sohamwankhade24@gmail.com';
const LINKEDIN_URL = 'https://www.linkedin.com/feed/';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 // Collaboration"
          title="Let's Connect"
          subtitle="Interested in technology, software development, AI, and meaningful collaborations. Connect with me through the following platforms."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {/* Email Card */}
          <div className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                Professional Email
              </h3>
              <p className="mt-1.5 font-mono text-sm break-all text-cyan-300">{EMAIL}</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-slate-900/75 px-3.5 py-2.5 text-xs font-medium text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span className="text-emerald-300">Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* GitHub Card */}
          <a
            href={GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition group-hover:scale-105">
                <Github className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">GitHub</h3>
              <p className="mt-1.5 font-mono text-sm text-cyan-300">
                @sohamwankhade24-cloud
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Explore repositories, Python labs, and S&amp;AI open-source pull requests.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-200 group-hover:text-white">
              <span>Visit GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </a>

          {/* LinkedIn Card */}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300 transition group-hover:scale-105">
                <Linkedin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">
                LinkedIn
              </h3>
              <p className="mt-1.5 font-mono text-sm text-blue-300">Soham Wankhade</p>
              <p className="mt-2 text-sm text-slate-300">
                Connect for internships, technical collaborations, and academic networking.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200 group-hover:text-white">
              <span>Open LinkedIn</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

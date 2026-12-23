import { useState } from 'react';
import { ArrowUp, Check, Copy, Mail, ArrowUpRight, FileText } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="contact"
      className="relative border-t border-[#858D89]/25 bg-[#080A09]"
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24 lg:pr-32 xl:pr-36">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          {/* Left CTA Block */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs tracking-[0.2em] text-[#00C853]">
              CONTACT
            </span>
            <h2 className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-[0.03em] text-[#E8EFEB] sm:text-6xl lg:text-7xl">
              HAVE SOMETHING
              <span className="block text-[#00C853]">WORTH BUILDING?</span>
            </h2>
            <p className="mt-4 font-display text-2xl font-semibold uppercase tracking-[0.08em] text-[#929B96]">
              Let&apos;s make it real.
            </p>

            {/* Primary Email CTA + Copy */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="chamfer-panel inline-flex items-center gap-2.5 bg-[#00C853] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#080A09] transition-colors hover:bg-[#00E676]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{CONTACT_INFO.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="chamfer-sm inline-flex items-center gap-2 border border-[#858D89]/35 bg-[#111513] px-4 py-3.5 font-mono text-xs tracking-[0.14em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00C853]" aria-hidden="true" />
                    <span>COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#858D89]/25 bg-[#111513] px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <span>GITHUB</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#858D89]" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#858D89]/25 bg-[#111513] px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LINKEDIN</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#858D89]" aria-hidden="true" />
              </a>

              <a
                href={CONTACT_INFO.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#858D89]/25 bg-[#111513] px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>RESUME</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#858D89]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Closing H2-Inspired Mechanical Visual + Return to Top */}
          <div className="flex flex-col items-start justify-between gap-6 border border-[#858D89]/20 bg-[#111513] p-5 lg:col-span-5">

            {/* Closing H2-inspired tail cowl + trellis wireframe visual */}
            <svg
              viewBox="0 0 360 130"
              className="w-full"
              role="img"
              aria-label="H2-inspired tubular trellis and aerodynamic tailpiece line illustration"
            >
              <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                {/* Trellis silhouette */}
                <path
                  d="M 22 92 L 96 42 L 178 48 L 136 96 Z"
                  stroke="#00C853"
                  strokeWidth="2.4"
                />
                <path
                  d="M 96 42 L 136 96 L 238 68 L 178 48"
                  stroke="#006B3C"
                  strokeWidth="1.8"
                />
                {/* Tail winglet line */}
                <path
                  d="M 178 48 L 322 22 L 338 30 L 245 72"
                  stroke="#E8EFEB"
                  strokeWidth="1.8"
                />
                <path
                  d="M 110 108 L 285 88 L 302 98 L 124 116"
                  stroke="#858D89"
                  strokeWidth="1.5"
                />
                <circle cx="96" cy="42" r="3" fill="#00C853" />
                <circle cx="178" cy="48" r="3" fill="#00C853" />
                <circle cx="238" cy="68" r="3" fill="#E8EFEB" />
              </g>
            </svg>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex w-full items-center justify-between border border-[#858D89]/30 bg-[#080A09] px-4 py-3 font-mono text-xs tracking-[0.18em] text-[#E8EFEB] transition-colors hover:border-[#00C853] hover:text-[#00C853]"
            >
              <span>RETURN TO START LINE</span>
              <ArrowUp
                className="h-4 w-4 text-[#00C853] transition-transform group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#858D89]/20 pt-6 font-mono text-[11px] tracking-[0.2em] text-[#929B96] sm:flex-row sm:items-center">
          <span>DESIGNED WITH INTENT. BUILT WITH CURIOSITY.</span>
          <span className="text-[#E8EFEB]">ARYAN VERMA © 2026</span>
        </div>
      </div>
    </footer>
  );
}

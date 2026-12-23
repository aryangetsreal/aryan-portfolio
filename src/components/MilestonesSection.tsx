import { Flag, Users, Terminal } from 'lucide-react';
import { MILESTONES } from '../data/portfolioData';

export function MilestonesSection() {
  return (
    <section
      id="milestones"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24 lg:pr-32 xl:pr-36"
    >
      <div className="mb-12 border-l-2 border-[#00C853] pl-4">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
          04 // THE TRACK RECORD
        </span>
        <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl lg:text-6xl">
          MILESTONES ON THE TRACK.
        </h2>
      </div>

      {/* Motorsport Timing Telemetry Rail */}
      <div className="relative pl-6 sm:pl-10">
        {/* Vertical timing rail */}
        <div
          className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#00C853] via-[#858D89]/40 to-[#006B3C] sm:left-3.5"
          aria-hidden="true"
        />

        <div className="space-y-6">
          {MILESTONES.map((item, idx) => {
            const isPrimary = idx === 0;
            return (
              <article
                key={item.sector}
                className={`relative border p-5 transition-colors sm:p-6 ${
                  isPrimary
                    ? 'carbon-weave border-[#00C853]/45'
                    : 'border-[#858D89]/25 bg-[#111513]'
                }`}
              >
                {/* Checkpoint node on rail */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center border sm:-left-[32px] ${
                    isPrimary
                      ? 'border-[#00C853] bg-[#00C853] shadow-[0_0_10px_rgba(0,200,83,0.7)]'
                      : 'border-[#858D89] bg-[#080A09]'
                  }`}
                />

                <div className="flex flex-col justify-between gap-3 border-b border-[#858D89]/15 pb-3.5 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#00C853]">
                      {item.sector}
                    </span>
                    <span className="text-[#858D89]">//</span>
                    <span className="font-mono text-[11px] tracking-[0.14em] text-[#E8EFEB]">
                      {item.timeframe}
                    </span>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 border border-[#858D89]/30 bg-[#080A09] px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#929B96]">
                    {item.scope === 'Team Achievement' ? (
                      <Flag className="h-3 w-3 text-[#00C853]" aria-hidden="true" />
                    ) : item.scope === 'Outreach & Operations' ? (
                      <Users className="h-3 w-3 text-[#00C853]" aria-hidden="true" />
                    ) : (
                      <Terminal className="h-3 w-3 text-[#00C853]" aria-hidden="true" />
                    )}
                    {item.scope.toUpperCase()}
                  </span>
                </div>

                <div className="mt-4 grid gap-4 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-5">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-[#E8EFEB] sm:text-3xl">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs tracking-[0.1em] text-[#929B96]">
                      {item.organization}
                    </p>
                    <p className="mt-2 font-mono text-[11px] tracking-[0.14em] text-[#00C853]">
                      ROLE: {item.role.toUpperCase()}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#929B96] md:col-span-7 sm:text-base">
                    {item.summary}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

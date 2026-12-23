import { MINDSET_STATEMENTS } from '../data/portfolioData';

const CORE_PILLARS = [
  'Learning by building',
  'Understanding systems beneath surface abstractions',
  'Experimenting across unfamiliar stacks',
  'Sharpening programming fundamentals',
  'Bridging software engineering and AI',
  'Turning rough ideas into working software',
] as const;

export function MindsetSection() {
  return (
    <section
      id="mindset"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24 lg:pr-32 xl:pr-36"
    >
      <div className="carbon-weave relative overflow-hidden border border-[#858D89]/25 p-6 sm:p-10 lg:p-12">
        <span className="font-mono text-xs tracking-[0.2em] text-[#00C853]">
          MINDSET
        </span>
        <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl lg:text-6xl">
          ALWAYS IN THE BUILD PHASE.
        </h2>

        <div className="mt-10 space-y-4">
          {MINDSET_STATEMENTS.map((statement) => (
            <div
              key={statement}
              className="border-l-2 border-[#858D89]/35 bg-[#080A09]/85 px-5 py-5 transition-colors hover:border-[#00C853]"
            >
              <p className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-3xl lg:text-4xl">
                {statement}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-3 border-t border-[#858D89]/20 pt-8 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_PILLARS.map((pillar) => (
            <div
              key={pillar}
              className="border border-[#858D89]/15 bg-[#080A09]/70 px-4 py-3 text-sm text-[#E8EFEB]/90"
            >
              {pillar}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

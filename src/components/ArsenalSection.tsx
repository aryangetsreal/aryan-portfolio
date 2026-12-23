import { useState } from 'react';
import { Code2, Cpu, Wrench } from 'lucide-react';
import { ESTABLISHED_SKILLS, EXPLORATION_AREAS } from '../data/portfolioData';

type FilterTab = 'all' | 'established' | 'exploring';

export function ArsenalSection() {
  const [filter, setFilter] = useState<FilterTab>('all');

  const showEstablished = filter === 'all' || filter === 'established';
  const showExploring = filter === 'all' || filter === 'exploring';

  return (
    <section
      id="arsenal"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24 lg:pr-32 xl:pr-36"
    >
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="border-l-2 border-[#00C853] pl-4">
          <span className="font-mono text-xs tracking-[0.2em] text-[#00C853]">
            ARSENAL
          </span>
          <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl lg:text-6xl">
            TOOLS OF THE TRADE.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#929B96] sm:text-base">
            Core languages and daily tooling separated from active areas of exploration—no
            arbitrary percentage scores.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter technical arsenal"
          className="inline-flex border border-[#858D89]/30 bg-[#111513] p-1 font-mono text-xs tracking-[0.12em]"
        >
          {[
            { id: 'all', label: 'ALL' },
            { id: 'established', label: 'CORE STACK' },
            { id: 'exploring', label: 'EXPLORING' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(tab.id as FilterTab)}
                className={`px-3.5 py-2 transition-colors ${
                  active
                    ? 'bg-[#00C853] font-semibold text-[#080A09]'
                    : 'text-[#929B96] hover:text-[#E8EFEB]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-10">
        {showEstablished && (
          <div className="border border-[#858D89]/25 bg-[#111513]/85 p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3 border-b border-[#858D89]/20 pb-4">
              <div className="flex h-9 w-9 items-center justify-center border border-[#00C853]/50 bg-[#080A09] text-[#00C853]">
                <Code2 className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#E8EFEB]">
                Programming &amp; Development Tooling
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ESTABLISHED_SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="border border-[#858D89]/20 bg-[#080A09] p-4 transition-colors hover:border-[#00C853]/60"
                >
                  <div className="flex items-center gap-2">
                    {skill.category === 'tooling' ? (
                      <Wrench className="h-4 w-4 text-[#00C853]" aria-hidden="true" />
                    ) : null}
                    <h4 className="font-display text-2xl font-bold tracking-wide text-[#E8EFEB]">
                      {skill.name}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#929B96]">{skill.context}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {showExploring && (
          <div className="carbon-weave border border-[#858D89]/25 p-5 sm:p-7">
            <div className="mb-6 flex items-center gap-3 border-b border-[#858D89]/20 pb-4">
              <div className="flex h-9 w-9 items-center justify-center border border-[#858D89]/40 bg-[#080A09] text-[#E8EFEB]">
                <Cpu className="h-4 w-4" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#E8EFEB]">
                Domains Under Exploration
              </h3>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {EXPLORATION_AREAS.map((area) => (
                <div
                  key={area.name}
                  className="border border-[#858D89]/20 bg-[#080A09]/90 p-4 transition-colors hover:border-[#858D89]/55"
                >
                  <h4 className="font-display text-xl font-bold tracking-wide text-[#E8EFEB]">
                    {area.name}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#929B96]">{area.context}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

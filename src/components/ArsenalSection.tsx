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
      {/* Header + Filter Controls */}
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="border-l-2 border-[#00C853] pl-4">
          <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
            02 // TECHNICAL ARSENAL
          </span>
          <h2 className="mt-1 font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl lg:text-6xl">
            TOOLS OF THE TRADE.
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[#929B96] sm:text-base">
            Separated honestly between established languages and daily tools versus active areas of
            engineering exploration—without fabricated proficiency percentages.
          </p>
        </div>

        {/* Mechanical Selector Switch */}
        <div
          role="tablist"
          aria-label="Filter technical arsenal"
          className="inline-flex border border-[#858D89]/30 bg-[#111513] p-1 font-mono text-[11px] tracking-[0.16em]"
        >
          {[
            { id: 'all', label: 'ALL MODULES' },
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
        {/* MODULE A: ESTABLISHED LANGUAGES & TOOLING */}
        {showEstablished && (
          <div className="border border-[#858D89]/25 bg-[#111513]/85 p-5 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#858D89]/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-[#00C853]/50 bg-[#080A09] text-[#00C853]">
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#00C853]">
                    MODULE A // ESTABLISHED FOUNDATION
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#E8EFEB]">
                    Programming &amp; Development Tooling
                  </h3>
                </div>
              </div>
              <span className="border border-[#006B3C] bg-[#006B3C]/15 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#00C853]">
                USED IN ACTIVE BUILDS
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ESTABLISHED_SKILLS.map((skill) => (
                <div
                  key={skill.name}
                  className="group relative border border-[#858D89]/20 bg-[#080A09] p-4 transition-colors hover:border-[#00C853]/60"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#858D89]">
                      {skill.category === 'programming' ? 'LANG' : 'TOOL'}
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] tracking-[0.16em] text-[#00C853]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#00C853]" />
                      {skill.status}
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center gap-2">
                    {skill.category === 'tooling' ? (
                      <Wrench className="h-4 w-4 text-[#858D89]" aria-hidden="true" />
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

        {/* MODULE B: AREAS OF EXPLORATION */}
        {showExploring && (
          <div className="carbon-weave border border-[#858D89]/25 p-5 sm:p-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#858D89]/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center border border-[#858D89]/40 bg-[#080A09] text-[#E8EFEB]">
                  <Cpu className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#929B96]">
                    MODULE B // RESEARCH &amp; APPLICATION
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase tracking-wider text-[#E8EFEB]">
                    Domains Under Active Exploration
                  </h3>
                </div>
              </div>
              <span className="border border-[#858D89]/30 bg-[#080A09] px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#929B96]">
                LEARNING BY BUILDING
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
              {EXPLORATION_AREAS.map((area, idx) => (
                <div
                  key={area.name}
                  className="border border-[#858D89]/20 bg-[#080A09]/90 p-4 transition-colors hover:border-[#858D89]/55"
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em]">
                    <span className="text-[#858D89]">EXP-{String(idx + 1).padStart(2, '0')}</span>
                    <span className="border border-[#858D89]/30 px-1.5 py-0.5 text-[9px] text-[#929B96]">
                      EXPLORING
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-xl font-bold tracking-wide text-[#E8EFEB]">
                    {area.name}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#929B96]">{area.context}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

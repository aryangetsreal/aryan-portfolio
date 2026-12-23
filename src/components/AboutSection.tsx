import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_CYCLE } from '../data/portfolioData';

const BLUEPRINT_NODES = [
  {
    id: 'core',
    code: 'NODE 01',
    title: 'Systems Beneath the Surface',
    detail: 'Understanding how compilers, OS panels, APIs, and data pipelines actually execute—not treating tools as black boxes.',
    cx: 210,
    cy: 195,
  },
  {
    id: 'tooling',
    code: 'NODE 02',
    title: 'Practical Engineering',
    detail: 'Turning real constraints—AI quota tracking, hospital privacy, fraud recovery—into working software across native and web.',
    cx: 325,
    cy: 132,
  },
  {
    id: 'velocity',
    code: 'NODE 03',
    title: 'Continuous Iteration',
    detail: 'Strengthening CS fundamentals while experimenting with AI workflows, language design, and clean developer tools.',
    cx: 122,
    cy: 292,
  },
] as const;

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedNodeId, setSelectedNodeId] = useState<string>('core');
  const activeNode = BLUEPRINT_NODES.find((n) => n.id === selectedNodeId) ?? BLUEPRINT_NODES[0];

  return (
    <section
      id="about"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24 lg:pr-32 xl:pr-36"
    >
      {/* Section Header */}
      <div className="mb-12 flex flex-col gap-3 border-l-2 border-[#00C853] pl-4">
        <span className="font-mono text-[11px] tracking-[0.24em] text-[#00C853]">
          01 // THE RIDER
        </span>
        <h2 className="font-display text-4xl font-extrabold uppercase tracking-[0.04em] text-[#E8EFEB] sm:text-5xl lg:text-6xl">
          THE MIND BEHIND THE MACHINE.
        </h2>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Custom Mechanical Engineering Visual (No stock photo) */}
        <div className="lg:col-span-5">
          <div className="carbon-weave relative border border-[#858D89]/25 p-5">
            {/* Corner panel fasteners */}
            <span className="absolute left-2 top-2 h-1.5 w-1.5 rounded-full bg-[#858D89]/60" aria-hidden="true" />
            <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#858D89]/60" aria-hidden="true" />
            <span className="absolute bottom-2 left-2 h-1.5 w-1.5 rounded-full bg-[#858D89]/60" aria-hidden="true" />
            <span className="absolute bottom-2 right-2 h-1.5 w-1.5 rounded-full bg-[#858D89]/60" aria-hidden="true" />

            <div className="mb-3 flex items-center justify-between border-b border-[#858D89]/20 pb-2 font-mono text-[10px] tracking-[0.2em] text-[#929B96]">
              <span>SPEC // IMPELLER &amp; CHASSIS</span>
              <span className="text-[#00C853]">LOCATION: BENGALURU</span>
            </div>

            {/* Interactive SVG Engineering Blueprint */}
            <svg
              viewBox="0 0 420 380"
              className="w-full"
              role="img"
              aria-label="Abstract supercharger impeller and tubular chassis engineering illustration"
            >
              <defs>
                <radialGradient id="impeller-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#00C853" stopOpacity="0.16" />
                  <stop offset="70%" stopColor="#006B3C" stopOpacity="0.05" />
                  <stop offset="100%" stopColor="#080A09" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Background blueprint grid */}
              <g stroke="#858D89" strokeOpacity="0.12" strokeWidth="0.7">
                {[60, 120, 180, 240, 300, 360].map((x) => (
                  <line key={`vx-${x}`} x1={x} y1="15" x2={x} y2="365" />
                ))}
                {[60, 120, 180, 240, 300].map((y) => (
                  <line key={`hy-${y}`} x1="15" y1={y} x2="405" y2={y} />
                ))}
              </g>

              <circle cx="210" cy="195" r="150" fill="url(#impeller-glow)" />

              {/* Outer volute casing rings */}
              <circle cx="210" cy="195" r="134" fill="none" stroke="#858D89" strokeOpacity="0.28" strokeDasharray="6 6" />
              <circle cx="210" cy="195" r="112" fill="#080A09" fillOpacity="0.6" stroke="#2D3531" strokeWidth="2" />
              <circle cx="210" cy="195" r="98" fill="none" stroke="#006B3C" strokeWidth="1.2" />

              {/* Tubular chassis triangulation lines */}
              <g stroke="#00C853" strokeOpacity="0.45" strokeWidth="2" fill="none">
                <path d="M 48 312 L 122 292 L 210 195 L 325 132 L 372 78" />
                <path d="M 122 292 L 298 316 L 325 132" strokeOpacity="0.25" />
              </g>

              {/* Rotating supercharger turbine blades (very slow subtle ambient motion) */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 48, ease: 'linear', repeat: Infinity }}
                style={{ originX: '210px', originY: '195px' }}
              >
                {Array.from({ length: 10 }, (_, idx) => idx * 36).map((deg) => (
                  <path
                    key={deg}
                    d="M 210 195 Q 232 154, 210 108 Q 222 152, 234 195 Z"
                    fill="#1D2420"
                    stroke="#858D89"
                    strokeWidth="0.9"
                    strokeOpacity="0.7"
                    transform={`rotate(${deg} 210 195)`}
                  />
                ))}
                <circle cx="210" cy="195" r="24" fill="#111513" stroke="#00C853" strokeWidth="1.8" />
                <circle cx="210" cy="195" r="8" fill="#00C853" />
              </motion.g>

              {/* Interactive Inspection Nodes */}
              {BLUEPRINT_NODES.map((node) => {
                const isSelected = node.id === selectedNodeId;
                return (
                  <g
                    key={node.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Inspect ${node.title}`}
                    onClick={() => setSelectedNodeId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedNodeId(node.id);
                      }
                    }}
                    className="cursor-pointer outline-none"
                  >
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r={isSelected ? 18 : 13}
                      fill={isSelected ? '#00C853' : '#858D89'}
                      fillOpacity={isSelected ? 0.18 : 0.1}
                      stroke={isSelected ? '#00C853' : '#858D89'}
                      strokeWidth="1.3"
                    />
                    <circle
                      cx={node.cx}
                      cy={node.cy}
                      r="5"
                      fill={isSelected ? '#00C853' : '#E8EFEB'}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Interactive Node Readout */}
            <div className="mt-3 border border-[#858D89]/20 bg-[#080A09] p-3.5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                <span className="text-[#00C853]">{activeNode.code}</span>
                <div className="flex gap-1.5">
                  {BLUEPRINT_NODES.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => setSelectedNodeId(n.id)}
                      className={`px-2 py-0.5 transition-colors ${
                        n.id === selectedNodeId
                          ? 'bg-[#00C853] text-[#080A09] font-semibold'
                          : 'bg-[#111513] text-[#929B96] hover:text-[#E8EFEB]'
                      }`}
                    >
                      {n.code.replace('NODE ', '')}
                    </button>
                  ))}
                </div>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-wide text-[#E8EFEB]">
                {activeNode.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#929B96]">
                {activeNode.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Editorial Bio + 01-04 Cycle */}
        <div className="lg:col-span-7">
          <div className="space-y-5 text-base leading-relaxed text-[#E8EFEB]/90 sm:text-[17px]">
            <p>
              Aryan Verma is a Computer Science and Engineering student at{' '}
              <span className="font-medium text-[#E8EFEB]">
                Newton School of Technology, Bengaluru
              </span>
              , graduating in 2030.
            </p>
            <p className="text-[#929B96]">
              He is interested in software engineering, programming, artificial intelligence,
              developer tools, automation, and building products. He enjoys exploring how systems
              work beneath the surface, experimenting with new technologies, and turning ideas
              into working software.
            </p>
            <p className="text-[#929B96]">
              His current journey focuses on strengthening core programming fundamentals while
              building practical projects across native macOS software, privacy engineering,
              clinical decision support, and language tooling.
            </p>
          </div>

          {/* Technical annotation bar */}
          <div className="mt-8 flex flex-wrap gap-3 border-y border-[#858D89]/20 py-4 font-mono text-[11px] tracking-[0.18em] text-[#929B96]">
            <span className="border border-[#858D89]/25 bg-[#111513] px-3 py-1 text-[#E8EFEB]">
              INSTITUTION: NST BENGALURU
            </span>
            <span className="border border-[#858D89]/25 bg-[#111513] px-3 py-1">
              DEGREE: B.TECH CSE (2030)
            </span>
            <span className="border border-[#006B3C] bg-[#006B3C]/15 px-3 py-1 text-[#00C853]">
              MODE: ENGINEERING
            </span>
          </div>

          {/* 01 LEARN — 04 IMPROVE Grid */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {ABOUT_CYCLE.map((item) => (
              <div
                key={item.code}
                className="chamfer-sm group border border-[#858D89]/20 bg-[#111513] p-4 transition-colors hover:border-[#00C853]/60"
              >
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em]">
                  <span className="text-[#00C853]">{item.code}</span>
                  <span className="h-px flex-1 mx-3 bg-[#858D89]/25 group-hover:bg-[#00C853]/40" />
                  <span className="font-semibold text-[#E8EFEB]">{item.label}</span>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[#929B96]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowRight, Terminal } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroGarage3D } from './HeroGarage3D';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#060807] pt-20"
    >
      {/* Live WebGL 3D Garage + Animated 3/4 Kawasaki Ninja H2R Stage */}
      <HeroGarage3D />

      {/* Left-Third Legibility Vignette (leaves right 65% workshop & H2R vivid and crisp) */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#060807]/95 via-[#060807]/55 to-transparent lg:via-[#060807]/38"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#060807] to-transparent"
        aria-hidden="true"
      />

      {/* Main Hero Copy Layer */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end pb-12 pt-44 sm:px-8 lg:justify-center lg:py-8 lg:pr-32 xl:pr-36 px-5">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-lg"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 border border-[#858D89]/30 bg-[#080A09]/85 px-3 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 bg-[#00C853]" aria-hidden="true" />
            <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#E8EFEB]">
              ENGINEER IN PROGRESS // BENGALURU, INDIA
            </span>
          </div>

          <h1 className="font-display text-6xl font-extrabold uppercase leading-[0.9] tracking-[0.02em] text-[#E8EFEB] sm:text-7xl xl:text-[5.5rem]">
            ARYAN
            <span className="block text-[#00C853]">VERMA</span>
          </h1>

          <p className="mt-4 font-display text-2xl font-bold uppercase tracking-[0.08em] text-[#E8EFEB]/95 sm:text-3xl">
            BUILDING BEYOND THE BLUEPRINT.
          </p>

          <p className="mt-3 max-w-md text-base leading-relaxed text-[#C4CCC8] sm:text-[17px]">
            Computer Science student. Developer. Builder of things that solve real problems.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="chamfer-panel group inline-flex items-center gap-2.5 bg-[#00C853] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#080A09] transition-all hover:bg-[#00E676]"
            >
              <span>INSPECT THE MACHINE</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="chamfer-panel inline-flex items-center gap-2 border border-[#858D89]/45 bg-[#080A09]/85 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#E8EFEB] backdrop-blur-sm transition-colors hover:border-[#00C853] hover:text-[#00C853]"
            >
              <span>GET IN TOUCH</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Technical Information Strip & Scroll Gate */}
      <div className="relative z-20 border-t border-[#858D89]/20 bg-[#060807]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:pr-32 xl:pr-36">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[11px] tracking-[0.2em] text-[#929B96]">
            <span className="flex items-center gap-2 text-[#E8EFEB]">
              <Terminal className="h-3.5 w-3.5 text-[#00C853]" aria-hidden="true" />
              CSE / NST BENGALURU / CLASS OF 2030
            </span>
            <span className="hidden text-[#858D89]/50 sm:inline">|</span>
            <span className="hidden sm:inline">BAY 01 // LIVE GARAGE RIG</span>
          </div>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 self-start font-mono text-[11px] tracking-[0.2em] text-[#929B96] transition-colors hover:text-[#00C853] sm:self-auto"
          >
            <span>SCROLL TO DISASSEMBLE</span>
            <span className="flex h-6 w-6 items-center justify-center border border-[#858D89]/35 bg-[#111513] transition-colors group-hover:border-[#00C853]">
              <ArrowDown className="h-3.5 w-3.5 text-[#00C853]" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { HeroGarage3D } from './HeroGarage3D';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#060807] pt-16"
    >
      {/* Blurred Animated 3D Garage & Centered Ninja H2R Background */}
      <HeroGarage3D />

      {/* Center Dark Scrim for High-Contrast Centered Typography */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 58% at 50% 48%, rgba(6,8,7,0.68) 0%, rgba(6,8,7,0.45) 55%, rgba(6,8,7,0.92) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Centered Hero Title & Subheading */}
      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-5 py-12 text-center sm:px-8 lg:pr-24">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <p className="mb-3 font-mono text-xs tracking-[0.26em] text-[#929B96] sm:text-sm">
            BENGALURU, INDIA
          </p>

          <h1 className="font-display text-7xl font-extrabold uppercase leading-[0.88] tracking-[0.02em] text-[#E8EFEB] drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)] sm:text-8xl md:text-[7.25rem] lg:text-[8.5rem] xl:text-[9.5rem]">
            ARYAN <span className="text-[#00C853]">VERMA</span>
          </h1>

          <p className="mt-5 font-display text-2xl font-bold uppercase tracking-[0.1em] text-[#E8EFEB] sm:text-4xl">
            BUILDING BEYOND THE BLUEPRINT.
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#D0D8D4] sm:text-lg">
            Computer Science student and developer building practical software that solves real problems.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="chamfer-panel group inline-flex items-center gap-2.5 bg-[#00C853] px-7 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#080A09] transition-all hover:bg-[#00E676]"
            >
              <span>INSPECT THE MACHINE</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="chamfer-panel inline-flex items-center gap-2 border border-[#858D89]/55 bg-[#080A09]/75 px-7 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#E8EFEB] backdrop-blur-sm transition-colors hover:border-[#00C853] hover:text-[#00C853]"
            >
              <span>GET IN TOUCH</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Clean Bottom Strip */}
      <div className="relative z-20 border-t border-[#858D89]/20 bg-[#060807]/85 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:pr-32 xl:pr-36">
          <span className="font-mono text-xs tracking-[0.16em] text-[#929B96]">
            CSE · Newton School of Technology · Class of 2030
          </span>

          <a
            href="#projects"
            className="group inline-flex items-center gap-2.5 self-start font-mono text-xs tracking-[0.16em] text-[#929B96] transition-colors hover:text-[#00C853] sm:self-auto"
          >
            <span>Scroll to inspect</span>
            <ArrowDown className="h-4 w-4 text-[#00C853] transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

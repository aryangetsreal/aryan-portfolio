import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

interface GearSeparatorProps {
  fromSector: string;
  toSector: string;
  label: string;
}

function PrecisionGearSvg({ className }: { className?: string }) {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="19" fill="#111513" stroke="#858D89" strokeWidth="1.2" strokeOpacity="0.45" />
      {teeth.map((deg) => (
        <rect
          key={deg}
          x="29.5"
          y="4"
          width="5"
          height="7"
          rx="0.8"
          fill="#1B211E"
          stroke="#858D89"
          strokeWidth="0.9"
          strokeOpacity="0.6"
          transform={`rotate(${deg} 32 32)`}
        />
      ))}
      <circle cx="32" cy="32" r="11" fill="#080A09" stroke="#006B3C" strokeWidth="1.2" />
      <circle cx="32" cy="32" r="4" fill="#00C853" fillOpacity="0.85" />
    </svg>
  );
}

export function GearSeparator({ fromSector, toSector, label }: GearSeparatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const primarySpin = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const secondarySpin = useTransform(scrollYProgress, [0, 1], [15, -165]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto flex max-w-7xl items-center gap-4 px-5 py-10 sm:px-8 lg:pr-32 xl:pr-36"
      aria-hidden="true"
    >
      {/* Left datum */}
      <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#858D89]">
        <span className="h-1.5 w-1.5 bg-[#00C853]" />
        <span>{fromSector}</span>
      </div>

      {/* Mechanical chain rail */}
      <div className="relative h-px flex-1 bg-[#858D89]/20">
        <div className="absolute left-0 top-1/2 h-1 w-8 -translate-y-1/2 bg-[#00C853]/70" />
      </div>

      {/* Interlocked twin gears */}
      <div className="relative flex shrink-0 items-center justify-center px-2">
        <motion.div
          style={{ rotate: prefersReducedMotion ? 0 : primarySpin }}
          className="h-9 w-9"
        >
          <PrecisionGearSvg className="h-full w-full" />
        </motion.div>
        <motion.div
          style={{ rotate: prefersReducedMotion ? 15 : secondarySpin }}
          className="-ml-2.5 mt-3 h-6 w-6"
        >
          <PrecisionGearSvg className="h-full w-full" />
        </motion.div>
        <span className="ml-3 hidden font-mono text-[10px] tracking-[0.2em] text-[#929B96] sm:inline">
          {label}
        </span>
      </div>

      {/* Right rail */}
      <div className="relative h-px flex-1 bg-[#858D89]/20">
        <div className="absolute right-0 top-1/2 h-1 w-8 -translate-y-1/2 bg-[#006B3C]" />
      </div>

      {/* Right datum */}
      <div className="shrink-0 font-mono text-[10px] tracking-[0.22em] text-[#858D89]">
        {toSector}
      </div>
    </div>
  );
}

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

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

export function GearSeparator() {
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
      className="relative mx-auto flex max-w-7xl items-center gap-4 px-5 py-8 sm:px-8 lg:pr-32 xl:pr-36"
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#858D89]/20" />

      <div className="relative flex shrink-0 items-center justify-center px-2">
        <motion.div
          style={{ rotate: prefersReducedMotion ? 0 : primarySpin }}
          className="h-8 w-8"
        >
          <PrecisionGearSvg className="h-full w-full" />
        </motion.div>
        <motion.div
          style={{ rotate: prefersReducedMotion ? 15 : secondarySpin }}
          className="-ml-2 mt-2.5 h-5 w-5"
        >
          <PrecisionGearSvg className="h-full w-full" />
        </motion.div>
      </div>

      <div className="h-px flex-1 bg-[#858D89]/20" />
    </div>
  );
}

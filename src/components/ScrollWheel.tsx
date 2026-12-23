import { useEffect, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';

function WheelSvg({ idPrefix, className }: { idPrefix: string; className?: string }) {
  const spokes = [0, 72, 144, 216, 288];
  const rotorHoles = Array.from({ length: 18 }, (_, i) => i * 20);
  const treadBlocks = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${idPrefix}-tyre`} cx="50%" cy="50%" r="50%">
          <stop offset="76%" stopColor="#0A0D0C" />
          <stop offset="88%" stopColor="#1B201D" />
          <stop offset="96%" stopColor="#0D100F" />
          <stop offset="100%" stopColor="#050606" />
        </radialGradient>
        <linearGradient id={`${idPrefix}-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B423F" />
          <stop offset="45%" stopColor="#191E1C" />
          <stop offset="100%" stopColor="#2B312E" />
        </linearGradient>
        <linearGradient id={`${idPrefix}-rotor`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6F7773" />
          <stop offset="50%" stopColor="#262B29" />
          <stop offset="100%" stopColor="#565E5A" />
        </linearGradient>
      </defs>

      {/* Outer track tyre */}
      <circle cx="120" cy="120" r="114" fill={`url(#${idPrefix}-tyre)`} stroke="#1D2320" strokeWidth="2" />

      {/* Subtle directional tyre sipes */}
      <g opacity="0.35">
        {treadBlocks.map((deg) => (
          <line
            key={deg}
            x1="120"
            y1="9"
            x2="124"
            y2="17"
            stroke="#858D89"
            strokeWidth="1.2"
            transform={`rotate(${deg} 120 120)`}
          />
        ))}
      </g>

      {/* Alloy rim lip */}
      <circle cx="120" cy="120" r="90" fill="#0B0E0D" stroke="#2D3330" strokeWidth="3" />

      {/* Kawasaki-inspired green rim pinstripe */}
      <circle
        cx="120"
        cy="120"
        r="86.5"
        fill="none"
        stroke="#00C853"
        strokeWidth="2.4"
        strokeDasharray="36 8 14 8"
        opacity="0.92"
      />
      <circle cx="120" cy="120" r="82" fill="none" stroke="#006B3C" strokeWidth="1" opacity="0.6" />

      {/* 5-spoke Y-split forged racing wheel */}
      <g>
        {spokes.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 120 120)`}>
            {/* Left Y branch */}
            <path
              d="M 116 105 L 106 72 L 99 40 L 106 38 L 115 70 L 120 98 Z"
              fill={`url(#${idPrefix}-metal)`}
              stroke="#48504C"
              strokeWidth="0.7"
            />
            {/* Right Y branch */}
            <path
              d="M 124 105 L 134 72 L 141 40 L 134 38 L 125 70 L 120 98 Z"
              fill={`url(#${idPrefix}-metal)`}
              stroke="#48504C"
              strokeWidth="0.7"
            />
            {/* Center machined rib */}
            <line x1="120" y1="102" x2="120" y2="75" stroke="#00C853" strokeWidth="1.2" opacity="0.55" />
          </g>
        ))}
      </g>

      {/* Floating wave-cut brake rotor */}
      <circle
        cx="120"
        cy="120"
        r="58"
        fill="none"
        stroke={`url(#${idPrefix}-rotor)`}
        strokeWidth="12"
        opacity="0.88"
      />
      <circle cx="120" cy="120" r="64" fill="none" stroke="#858D89" strokeWidth="0.9" opacity="0.45" />
      <circle cx="120" cy="120" r="52" fill="none" stroke="#006B3C" strokeWidth="1" opacity="0.75" />

      {/* Drilled rotor cooling holes */}
      <g>
        {rotorHoles.map((deg) => (
          <g key={deg} transform={`rotate(${deg} 120 120)`}>
            <circle cx="120" cy="60" r="1.4" fill="#080A09" />
            <circle cx="123" cy="64" r="1.1" fill="#080A09" />
          </g>
        ))}
      </g>

      {/* Rotor carrier bobbins */}
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <circle
          key={deg}
          cx="120"
          cy="73"
          r="2.6"
          fill="#111513"
          stroke="#858D89"
          strokeWidth="1"
          transform={`rotate(${deg} 120 120)`}
        />
      ))}

      {/* Central billet hub & axle nut */}
      <circle cx="120" cy="120" r="24" fill="#131816" stroke="#454E49" strokeWidth="2" />
      <circle cx="120" cy="120" r="16" fill="#0B0E0D" stroke="#00C853" strokeWidth="1.2" opacity="0.85" />
      <polygon
        points="120,109 129.5,114.5 129.5,125.5 120,131 110.5,125.5 110.5,114.5"
        fill="#222825"
        stroke="#858D89"
        strokeWidth="1.1"
      />
      <circle cx="120" cy="120" r="4" fill="#00C853" opacity="0.9" />
    </svg>
  );
}

export function ScrollWheel() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.35,
  });

  // 3 full wheel rotations across the full scroll height
  const wheelRotation = useTransform(smoothProgress, [0, 1], [0, 1080]);
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPercent(Math.round(latest * 100));
  });

  // Ensure initial value aligns if page loads mid-scroll
  useEffect(() => {
    setPercent(Math.round(scrollYProgress.get() * 100));
  }, [scrollYProgress]);

  const paddedPercent = String(percent).padStart(3, '0');

  return (
    <>
      {/* Desktop docked wheel in dedicated right gutter — stacked vertically so it never overlaps content */}
      <aside
        aria-label="Scroll progress motorcycle wheel"
        className="pointer-events-none fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 select-none lg:flex lg:flex-col lg:items-end"
      >
        {/* Telemetry readout tag docked cleanly above wheel */}
        <div className="mb-2 mr-3 flex flex-col items-end rounded-sm border border-[#858D89]/25 bg-[#080A09]/92 px-2.5 py-1 backdrop-blur-sm">
          <span className="font-mono text-[8px] tracking-[0.2em] text-[#929B96]">
            WHEEL
          </span>
          <span className="font-mono text-xs font-semibold tracking-wider text-[#E8EFEB]">
            <span className="text-[#00C853]">{paddedPercent}</span>%
          </span>
        </div>

        {/* Stationary radial caliper + rotating wheel cropped cleanly along viewport edge */}
        <div className="relative h-[184px] w-[94px] overflow-hidden xl:h-[212px] xl:w-[108px]">
          {/* Ambient dark rim glow */}
          <div
            className="absolute left-2 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-[#00C853]/10 blur-2xl"
            aria-hidden="true"
          />

          {/* Rotating Wheel */}
          <motion.div
            style={{
              rotate: prefersReducedMotion ? 0 : wheelRotation,
              willChange: 'transform',
            }}
            className="absolute left-1 top-0 h-[184px] w-[184px] xl:h-[212px] xl:w-[212px]"
          >
            <WheelSvg idPrefix="desktop-wheel" className="h-full w-full drop-shadow-[0_0_24px_rgba(0,0,0,0.9)]" />
          </motion.div>

          {/* Stationary Brembo-inspired radial brake caliper overlay */}
          <svg
            viewBox="0 0 80 120"
            className="pointer-events-none absolute left-[15px] top-[20px] h-[60px] w-[40px] xl:left-[18px] xl:top-[24px] xl:h-[70px]"
            aria-hidden="true"
          >
            <path
              d="M 10 38 C 14 14, 34 4, 56 8 L 62 24 C 46 24, 34 32, 30 48 L 12 46 Z"
              fill="#161B18"
              stroke="#858D89"
              strokeWidth="1.3"
            />
            <path d="M 22 24 L 46 16" stroke="#00C853" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="24" cy="36" r="2.2" fill="#858D89" />
            <circle cx="48" cy="18" r="2.2" fill="#858D89" />
          </svg>
        </div>

        {/* Vertical track scale bar */}
        <div className="mr-3 mt-2.5 flex items-center gap-2">
          <span className="font-mono text-[9px] tracking-[0.2em] text-[#858D89]">TRK</span>
          <div className="relative h-16 w-[3px] overflow-hidden bg-[#111513] ring-1 ring-[#858D89]/25">
            <motion.div
              className="absolute bottom-0 left-0 right-0 origin-bottom bg-gradient-to-t from-[#006B3C] to-[#00C853]"
              style={{
                height: '100%',
                scaleY: scrollYProgress,
                transformOrigin: 'top',
              }}
            />
          </div>
        </div>
      </aside>

      {/* Mobile & Tablet compact scroll progress wheel bar */}
      <div
        aria-label="Scroll progress indicator"
        className="pointer-events-none fixed bottom-2.5 right-2.5 z-30 flex items-center gap-2 rounded-sm border border-[#858D89]/25 bg-[#080A09]/88 px-2 py-1 shadow-lg backdrop-blur-md lg:hidden"
      >
        <motion.div
          style={{
            rotate: prefersReducedMotion ? 0 : wheelRotation,
            willChange: 'transform',
          }}
          className="h-5 w-5 shrink-0"
        >
          <WheelSvg idPrefix="mobile-wheel" className="h-full w-full" />
        </motion.div>
        <div className="flex items-baseline gap-1 leading-none">
          <span className="font-mono text-[8px] tracking-[0.16em] text-[#929B96]">TRK</span>
          <span className="font-mono text-[10px] font-semibold text-[#E8EFEB]">
            <span className="text-[#00C853]">{paddedPercent}</span>%
          </span>
        </div>
      </div>
    </>
  );
}

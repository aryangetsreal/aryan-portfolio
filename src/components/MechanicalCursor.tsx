import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export function MechanicalCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const ringX = useSpring(rawX, { stiffness: 450, damping: 32, mass: 0.2 });
  const ringY = useSpring(rawY, { stiffness: 450, damping: 32, mass: 0.2 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isClickable = Boolean(
        target?.closest('a, button, [role="button"], input, textarea, [data-interactive="true"]')
      );
      setInteractive(isClickable);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [prefersReducedMotion, rawX, rawY, visible]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="true"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 150ms ease' }}
    >
      {/* Precision outer reticle */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: interactive ? 1.55 : 1,
          borderColor: interactive ? 'rgba(0, 200, 83, 0.95)' : 'rgba(133, 141, 137, 0.55)',
        }}
        transition={{ duration: 0.16 }}
        className="absolute h-7 w-7 rounded-full border border-[#858D89]/60"
      >
        <span className="absolute left-1/2 top-0 h-1.5 w-px -translate-x-1/2 -translate-y-1/2 bg-[#00C853]" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-px -translate-x-1/2 translate-y-1/2 bg-[#00C853]" />
        <span className="absolute left-0 top-1/2 h-px w-1.5 -translate-x-1/2 -translate-y-1/2 bg-[#00C853]" />
        <span className="absolute right-0 top-1/2 h-px w-1.5 -translate-y-1/2 translate-x-1/2 bg-[#00C853]" />
      </motion.div>

      {/* Center mechanical point */}
      <motion.div
        style={{
          x: rawX,
          y: rawY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: interactive ? 0.7 : 1,
        }}
        className="absolute h-1.5 w-1.5 rounded-full bg-[#00C853] shadow-[0_0_8px_rgba(0,200,83,0.9)]"
      />
    </div>
  );
}

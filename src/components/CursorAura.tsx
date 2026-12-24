import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Subtle spring-smoothed interactive cursor glow for desktop pointers.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function CursorAura() {
  const [enabled, setEnabled] = useState(false);
  const [hoveringInteractive, setHoveringInteractive] = useState(false);

  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 24, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 24, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;
    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(target?.closest('a, button, input, textarea, [role="tab"]'));
      setHoveringInteractive(interactive);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {/* Large soft translucent glass aura following cursor */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(var(--accent-rgb), 0.14) 0%, rgba(var(--accent-2-rgb), 0.05) 45%, transparent 72%)',
        }}
        animate={{ scale: hoveringInteractive ? 1.28 : 1 }}
        transition={{ duration: 0.25 }}
        className="w-[340px] h-[340px] rounded-full blur-2xl"
      />
    </div>
  );
}

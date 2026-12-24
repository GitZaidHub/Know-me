import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Fixed atmospheric backdrop combining flowing curvy SVG ribbons,
 * dual-tone theme-reactive mesh orbs, and subtle scroll-linked parallax.
 */
export default function FluidBackdrop() {
  const { scrollYProgress } = useScroll();
  const waveY1 = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const waveY2 = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const orbScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.12, 0.96]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[var(--bg-canvas)] transition-colors duration-300"
    >
      {/* Large breathing dual-tone color mesh orbs */}
      <motion.div
        style={{
          scale: orbScale,
          background:
            'radial-gradient(circle, rgba(var(--accent-rgb), 0.34) 0%, rgba(var(--accent-rgb), 0.08) 48%, transparent 72%)',
        }}
        className="animate-orb-a absolute -top-44 -left-32 w-[620px] h-[620px] rounded-full blur-[90px] opacity-65 dark:opacity-75"
      />
      <motion.div
        style={{
          background:
            'radial-gradient(circle, rgba(var(--accent-2-rgb), 0.28) 0%, rgba(var(--accent-2-rgb), 0.06) 50%, transparent 74%)',
        }}
        className="animate-orb-b absolute top-[22%] -right-40 w-[680px] h-[680px] rounded-full blur-[100px] opacity-60 dark:opacity-70"
      />
      <motion.div
        style={{
          background:
            'radial-gradient(circle, rgba(var(--accent-rgb), 0.22) 0%, rgba(var(--accent-2-rgb), 0.1) 52%, transparent 76%)',
        }}
        className="animate-orb-a absolute bottom-[-160px] left-[20%] w-[700px] h-[540px] rounded-full blur-[110px] opacity-55 dark:opacity-65"
      />

      {/* Flowing curvy SVG ribbon 1 (scroll parallax) */}
      <motion.svg
        style={{ y: waveY1 }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-[120%] opacity-45 dark:opacity-35"
      >
        <defs>
          <linearGradient id="ribbonGradA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(var(--accent-rgb), 0.32)" />
            <stop offset="50%" stopColor="rgba(var(--accent-2-rgb), 0.18)" />
            <stop offset="100%" stopColor="rgba(var(--accent-rgb), 0.04)" />
          </linearGradient>
        </defs>
        <path
          d="M-120,240 C220,60 440,420 760,260 C1080,100 1240,390 1560,180 L1560,460 C1240,660 1060,360 740,510 C420,660 220,300 -120,490 Z"
          fill="url(#ribbonGradA)"
          className="animate-wave-slow"
        />
      </motion.svg>

      {/* Crisp silky SVG contour lines (no harsh grid squares!) */}
      <motion.svg
        style={{ y: waveY2 }}
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-[120%] opacity-40 dark:opacity-30"
      >
        <defs>
          <linearGradient id="contourStroke" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(var(--accent-rgb), 0)" />
            <stop offset="35%" stopColor="rgba(var(--accent-rgb), 0.55)" />
            <stop offset="70%" stopColor="rgba(var(--accent-2-rgb), 0.55)" />
            <stop offset="100%" stopColor="rgba(var(--accent-2-rgb), 0)" />
          </linearGradient>
        </defs>
        <path
          d="M-80,180 C260,360 540,40 860,230 C1180,420 1320,160 1540,260"
          stroke="url(#contourStroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-80,460 C320,260 560,620 920,420 C1180,270 1340,520 1540,440"
          stroke="url(#contourStroke)"
          strokeWidth="1.25"
        />
        <path
          d="M-80,720 C240,560 560,820 880,660 C1140,530 1300,760 1540,680"
          stroke="url(#contourStroke)"
          strokeWidth="1"
        />
      </motion.svg>

      {/* Ultra-subtle glass sheen top vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/20 dark:from-transparent dark:via-transparent dark:to-black/30" />
    </div>
  );
}

import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, visible: false });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top, visible: true });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos((p) => ({ ...p, visible: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pos.visible ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(var(--accent-rgb), 0.16), rgba(var(--accent-2-rgb), 0.06) 45%, transparent 72%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

export function MagneticWrap({
  children,
  strength = 0.22,
  className = '',
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

const MARQUEE_ITEMS = [
  'React.js',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'MongoDB',
  'Drizzle ORM',
  'Gemini API',
  'Groq',
  'MCP Protocol',
  'Tailwind CSS',
  'REST APIs',
  'AWS',
  'Docker',
  'CI/CD',
];

export function TechMarquee() {
  return (
    <div className="marquee-wrapper relative overflow-hidden my-2 py-4 select-none">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="glass-card rounded-full overflow-hidden py-3 relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-[var(--bg-canvas)]/70 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-[var(--bg-canvas)]/70 to-transparent"
          />

          <div className="animate-marquee items-center">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div key={`${item}-${idx}`} className="flex items-center shrink-0">
                <span className="font-mono text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] px-5 sm:px-6 whitespace-nowrap hover:text-[var(--accent-main)] transition-colors">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs"
                  style={{ color: 'var(--accent-main)', opacity: 0.55 }}
                >
                  ✦
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

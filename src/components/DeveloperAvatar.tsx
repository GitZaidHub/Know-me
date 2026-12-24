import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const EXPRESSIONS = [
  { bubble: 'Hey there! 👋', mood: 'wave' as const },
  { bubble: 'Try moving your cursor 👀', mood: 'curious' as const },
  { bubble: 'Let’s ship something cool 🚀', mood: 'happy' as const },
  { bubble: 'Check out Play Lab below!', mood: 'wink' as const },
  { bubble: 'Press ⌘K for quick jumps', mood: 'cool' as const },
  { bubble: 'Open to AI & Full-Stack roles', mood: 'happy' as const },
];

/**
 * Interactive vector developer avatar placed beside the hero name.
 * Tracks cursor position with eyes/head, blinks naturally, waves on hover/click,
 * and cycles friendly engineering reactions when clicked.
 */
export default function DeveloperAvatar() {
  const wrapRef = useRef<HTMLButtonElement>(null);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [headTilt, setHeadTilt] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [exprIdx, setExprIdx] = useState(-1);
  const [hovered, setHovered] = useState(false);
  const [waving, setWaving] = useState(false);
  const hideTimer = useRef<number | null>(null);

  // Smooth cursor eye tracking
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e: MouseEvent) => {
      const rect = wrapRef.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const max = 3.2;
      setEyeOffset({
        x: Math.max(-max, Math.min(max, (dx / dist) * Math.min(dist / 40, 1) * max)),
        y: Math.max(-max, Math.min(max, (dy / dist) * Math.min(dist / 40, 1) * max)),
      });
      setHeadTilt(Math.max(-7, Math.min(7, dx / 70)));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // Natural blinking loop
  useEffect(() => {
    let timeoutId: number;
    const scheduleBlink = () => {
      timeoutId = window.setTimeout(() => {
        setBlinking(true);
        window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 140);
      }, 2600 + Math.random() * 2800);
    };
    scheduleBlink();
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    return () => {
      if (hideTimer.current) window.clearTimeout(hideTimer.current);
    };
  }, []);

  const handleClick = () => {
    const next = (exprIdx + 1) % EXPRESSIONS.length;
    setExprIdx(next);
    setWaving(true);
    if (hideTimer.current) window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => {
      setWaving(false);
    }, 1100);
    hideTimer.current = window.setTimeout(() => {
      setExprIdx(-1);
    }, 3400);
  };

  const activeExpr = exprIdx >= 0 ? EXPRESSIONS[exprIdx] : null;
  const showWave = waving || hovered;
  const isWinking = activeExpr?.mood === 'wink';

  return (
    <div className="relative inline-flex items-center shrink-0">
      {/* Interactive speech bubble */}
      <AnimatePresence>
        {(activeExpr || hovered) && (
          <motion.div
            key={activeExpr ? activeExpr.bubble : 'hover-hint'}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 360, damping: 24 }}
            className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:-right-2 z-20 px-3 py-1.5 rounded-full glass-strong text-[11px] font-semibold text-[var(--text-ink)] whitespace-nowrap shadow-lg"
          >
            {activeExpr ? activeExpr.bubble : 'Click me! 👋'}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={wrapRef}
        type="button"
        onClick={handleClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.93 }}
        aria-label="Interact with Mohd Zaid avatar"
        title="Click to interact!"
        className="relative w-16 h-16 sm:w-[76px] sm:h-[76px] rounded-full glass-strong p-1 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-main)] shadow-[0_12px_30px_-8px_rgba(var(--accent-rgb),0.45)] overflow-visible"
      >
        {/* Subtle pulsing theme glow ring behind avatar */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full opacity-35 blur-md transition-colors duration-300"
          style={{ background: 'var(--accent-main)' }}
        />

        {/* Custom stylized interactive SVG developer avatar */}
        <motion.svg
          viewBox="0 0 96 96"
          className="relative z-10 w-full h-full overflow-visible"
          animate={{ rotate: headTilt }}
          transition={{ type: 'spring', stiffness: 180, damping: 18 }}
        >
          <defs>
            <linearGradient id="avatarBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(var(--accent-rgb), 0.25)" />
              <stop offset="100%" stopColor="rgba(var(--accent-2-rgb), 0.28)" />
            </linearGradient>
            <clipPath id="avatarCircleClip">
              <circle cx="48" cy="48" r="44" />
            </clipPath>
          </defs>

          {/* Inner circular background */}
          <circle cx="48" cy="48" r="44" fill="url(#avatarBg)" />

          <g clipPath="url(#avatarCircleClip)">
            {/* Hoodie / Shoulders */}
            <path
              d="M16 94 C18 72 32 66 48 66 C64 66 78 72 80 94 Z"
              fill="#0F172A"
            />
            <path
              d="M37 66 L48 77 L59 66"
              fill="none"
              stroke="var(--accent-main)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Neck */}
            <rect x="42" y="57" width="12" height="12" rx="4" fill="#D4A373" />

            {/* Headphones band */}
            <path
              d="M23 44 C23 23 73 23 73 44"
              fill="none"
              stroke="#1E293B"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <rect x="19" y="40" width="8" height="15" rx="4" fill="var(--accent-main)" />
            <rect x="69" y="40" width="8" height="15" rx="4" fill="var(--accent-main)" />

            {/* Face */}
            <rect x="29" y="26" width="38" height="36" rx="17" fill="#E0B287" />

            {/* Subtle warm blush cheeks */}
            <ellipse cx="35" cy="50" rx="3.2" ry="1.8" fill="#E76F51" opacity="0.28" />
            <ellipse cx="61" cy="50" rx="3.2" ry="1.8" fill="#E76F51" opacity="0.28" />

            {/* Modern dark hair */}
            <path
              d="M27 38 C26 22 39 17 50 18 C62 19 70 25 69 39 C65 31 58 27 48 27 C39 27 32 31 27 38 Z"
              fill="#111827"
            />
            <path
              d="M32 27 C38 22 47 21 56 24"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Glasses frame */}
            <g>
              <rect
                x="33"
                y="38"
                width="13"
                height="9.5"
                rx="3"
                fill="rgba(255,255,255,0.22)"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <rect
                x="50"
                y="38"
                width="13"
                height="9.5"
                rx="3"
                fill="rgba(255,255,255,0.22)"
                stroke="#0F172A"
                strokeWidth="2"
              />
              <line x1="46" y1="42" x2="50" y2="42" stroke="#0F172A" strokeWidth="2" />
              {/* Subtle theme reflection glints on glasses */}
              <line
                x1="35.5"
                y1="40.5"
                x2="38.5"
                y2="43.5"
                stroke="var(--accent-secondary)"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.85"
              />
              <line
                x1="52.5"
                y1="40.5"
                x2="55.5"
                y2="43.5"
                stroke="var(--accent-secondary)"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.85"
              />
            </g>

            {/* Cursor-tracking Eyes */}
            <g>
              {blinking ? (
                <>
                  <line x1="37" y1="43" x2="42" y2="43" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                  <line x1="54" y1="43" x2="59" y2="43" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <circle
                    cx={39.5 + eyeOffset.x * 0.65}
                    cy={43 + eyeOffset.y * 0.55}
                    r="2.1"
                    fill="#0F172A"
                  />
                  {isWinking ? (
                    <path
                      d="M53.5 43.2 Q56.5 40.8 59.5 43.2"
                      fill="none"
                      stroke="#0F172A"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  ) : (
                    <circle
                      cx={56.5 + eyeOffset.x * 0.65}
                      cy={43 + eyeOffset.y * 0.55}
                      r="2.1"
                      fill="#0F172A"
                    />
                  )}
                </>
              )}
            </g>

            {/* Expressive Smile */}
            <motion.path
              d={
                activeExpr?.mood === 'happy' || showWave
                  ? 'M42 52 Q48 58 54 52'
                  : activeExpr?.mood === 'curious'
                    ? 'M43 53.5 Q48 52 53 53.5'
                    : 'M43 52.5 Q48 56.5 53 52.5'
              }
              fill="none"
              stroke="#5C3A21"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </g>

          {/* Animated waving hand popping slightly outside the frame on hover/click */}
          <AnimatePresence>
            {showWave && (
              <motion.g
                initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotate: [0, 18, -12, 16, 0],
                }}
                exit={{ opacity: 0, scale: 0.4 }}
                transition={{ duration: 0.75, ease: 'easeInOut' }}
                style={{ transformOrigin: '78px 72px' }}
              >
                <circle cx="77" cy="68" r="10" fill="#E0B287" stroke="#0F172A" strokeWidth="1.5" />
                <text x="77" y="72.5" textAnchor="middle" fontSize="11">
                  👋
                </text>
              </motion.g>
            )}
          </AnimatePresence>
        </motion.svg>
      </motion.button>
    </div>
  );
}

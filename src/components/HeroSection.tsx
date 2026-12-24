import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Compass,
  FileText,
  Github,
  Linkedin,
  Mail,
  Play,
  RotateCcw,
  Terminal,
} from 'lucide-react';
import { INSPECTOR_SCENARIOS, PROFILE, QUICK_FACTS } from '../data/portfolio';
import { MagneticWrap, TechMarquee } from './MotionPrimitives';
import DeveloperAvatar from './DeveloperAvatar';

interface HeroSectionProps {
  onOpenResumeStudio: () => void;
  onStartTour: () => void;
  onOpenTerminal: () => void;
}

const ROLE_PHRASES = [
  'Full-Stack Developer',
  'AI Systems Builder',
  'MCP Tool Explorer',
  'Curious Engineer',
];

export default function HeroSection({
  onOpenResumeStudio,
  onStartTour,
  onOpenTerminal,
}: HeroSectionProps) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeId, setActiveId] = useState(INSPECTOR_SCENARIOS[1].id);
  const [visibleSteps, setVisibleSteps] = useState(2);
  const [isTracing, setIsTracing] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const timerRef = useRef<number | null>(null);

  const scenario = INSPECTOR_SCENARIOS.find((s) => s.id === activeId) ?? INSPECTOR_SCENARIOS[0];

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIdx((i) => (i + 1) % ROLE_PHRASES.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);

  const clearTraceTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTraceTimer, []);

  const handleSelectScenario = (id: string) => {
    clearTraceTimer();
    setIsTracing(false);
    setActiveId(id);
    setVisibleSteps(2);
  };

  const handleSimulateTrace = () => {
    clearTraceTimer();
    setIsTracing(true);
    setVisibleSteps(1);
    let step = 1;
    timerRef.current = window.setInterval(() => {
      step += 1;
      setVisibleSteps(step);
      if (step >= scenario.trace.length) {
        clearTraceTimer();
        setIsTracing(false);
      }
    }, 480);
  };

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.5 });
  };

  const tagStyle = (tag: 'input' | 'process' | 'fallback' | 'output') => {
    switch (tag) {
      case 'input':
        return 'text-sky-300';
      case 'fallback':
        return 'text-amber-300';
      case 'output':
        return 'text-emerald-300';
      default:
        return 'text-slate-300';
    }
  };

  const tagLabel = (tag: 'input' | 'process' | 'fallback' | 'output') => {
    switch (tag) {
      case 'input':
        return 'REQ';
      case 'fallback':
        return 'RETRY';
      case 'output':
        return 'DONE';
      default:
        return 'STEP';
    }
  };

  return (
    <>
      <section id="top" className="relative pt-10 pb-10 lg:pt-16 lg:pb-14">
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left column */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <div className="h-7 overflow-hidden mb-3 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={ROLE_PHRASES[roleIdx]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="font-mono text-xs sm:text-sm font-medium text-[var(--accent-main)]"
                  >
                    {ROLE_PHRASES[roleIdx]}
                  </motion.p>
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-4 sm:gap-5"
              >
                <h1 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.04em] leading-[1.02] text-[clamp(2.65rem,5.2vw,4.35rem)]">
                  Mohd Zaid
                </h1>
                <DeveloperAvatar />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-semibold text-[var(--text-secondary)] tracking-[-0.02em] leading-[1.2] text-[clamp(1.35rem,2.4vw,1.9rem)] mt-3 max-w-xl"
              >
                {PROFILE.headline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[var(--text-secondary)] max-w-[54ch]"
              >
                {PROFILE.intro}
              </motion.p>

              {/* Magnetic curvy CTA row */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <MagneticWrap>
                  <button
                    type="button"
                    onClick={onStartTour}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-full transition-colors duration-150 shadow-[0_12px_28px_-8px_rgba(var(--accent-rgb),0.55)] cursor-pointer whitespace-nowrap"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    Take Guided Tour
                  </button>
                </MagneticWrap>

                <MagneticWrap strength={0.16}>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1.5 px-5 py-3 text-sm font-semibold text-[var(--text-ink)] glass-card hover:border-[var(--accent-main)] rounded-full transition-colors duration-150 whitespace-nowrap"
                  >
                    View My Work
                    <ArrowDownRight className="w-4 h-4 text-[var(--accent-main)]" aria-hidden="true" />
                  </a>
                </MagneticWrap>

                <button
                  type="button"
                  onClick={onOpenResumeStudio}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent-main)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Resume Studio
                </button>
              </motion.div>

              {/* Social & Terminal row */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.28 }}
                className="mt-8 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[var(--text-secondary)]"
              >
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-ink)] transition-colors"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--text-ink)] transition-colors"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  LinkedIn
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 hover:text-[var(--accent-main)] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Contact
                </a>
                <button
                  type="button"
                  onClick={onOpenTerminal}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-muted)] hover:text-[var(--accent-main)] transition-colors cursor-pointer sm:ml-auto"
                >
                  <Terminal className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Shell
                </button>
              </motion.div>
            </div>

            {/* Right column: Frosted dark-glass 3D-tilt Architecture Inspector */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
              style={{ perspective: 1100 }}
            >
              <motion.div
                onMouseMove={handleCardMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: 'spring', stiffness: 220, damping: 24 }}
                className="w-full rounded-[28px] bg-[#0B1224]/85 backdrop-blur-2xl border border-white/15 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)] flex flex-col overflow-hidden will-change-transform"
              >
                <div className="flex items-center justify-between gap-2 px-5 py-3.5 bg-white/[0.04] border-b border-white/10 overflow-x-auto">
                  <div role="tablist" aria-label="Architecture examples" className="flex items-center gap-1 shrink-0">
                    {INSPECTOR_SCENARIOS.map((item) => {
                      const active = item.id === scenario.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => handleSelectScenario(item.id)}
                          className={`px-3 py-1.5 text-xs font-mono rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white/15 text-white'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                          }`}
                        >
                          {item.filename}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleSimulateTrace}
                    disabled={isTracing}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[11px] font-medium text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] disabled:opacity-65 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isTracing ? (
                      <>
                        <RotateCcw className="w-3 h-3 animate-spin" aria-hidden="true" />
                        Tracing
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3 fill-current" aria-hidden="true" />
                        Run Trace
                      </>
                    )}
                  </button>
                </div>

                <div className="px-6 pt-5 pb-4 border-b border-white/10">
                  <p className="text-xs text-slate-400 mb-3">{scenario.summary}</p>
                  <div className="font-mono text-[12px] sm:text-[12.5px] leading-[1.68] overflow-x-auto">
                    {scenario.code.map((row) => (
                      <div key={row.line} className="flex gap-4 min-w-max">
                        <span className="text-slate-600 select-none tabular w-4 text-right">{row.line}</span>
                        <span
                          className={
                            row.tone === 'accent'
                              ? 'text-sky-300'
                              : row.tone === 'key'
                                ? 'text-blue-200'
                                : 'text-slate-200'
                          }
                        >
                          {row.text}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="px-6 py-5 flex-1 flex flex-col justify-between bg-black/20">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[11px] font-mono text-slate-400">
                        Conceptual Flow ({visibleSteps}/{scenario.trace.length})
                      </span>
                      <span className="text-[11px] text-slate-500">Tilt &amp; trace interactive</span>
                    </div>

                    <div className="space-y-2.5">
                      <AnimatePresence mode="popLayout">
                        {scenario.trace.slice(0, visibleSteps).map((step, i) => (
                          <motion.div
                            key={`${scenario.id}-${step.id}`}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                            className="flex items-start gap-3 text-xs rounded-2xl bg-white/[0.05] border border-white/10 px-3.5 py-2.5"
                          >
                            <span className={`font-mono font-medium shrink-0 w-11 ${tagStyle(step.tag)}`}>
                              {tagLabel(step.tag)}
                            </span>
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-100">{step.stage}</span>
                              <span className="text-slate-500 mx-1.5" aria-hidden="true">·</span>
                              <span className="text-slate-400">{step.detail}</span>
                            </div>
                            {i === visibleSteps - 1 && i < scenario.trace.length - 1 && (
                              <ArrowRight className="w-3.5 h-3.5 text-slate-500 ml-auto shrink-0 mt-0.5" aria-hidden="true" />
                            )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </div>

                  {visibleSteps < scenario.trace.length && (
                    <button
                      type="button"
                      onClick={handleSimulateTrace}
                      className="mt-4 text-left text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      Run Trace to step through the full {scenario.label} pipeline →
                    </button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Curvy frosted-glass quick highlights bar */}
          <div className="mt-12 glass-card rounded-3xl px-6 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {QUICK_FACTS.map((fact, idx) => (
              <motion.div
                key={fact.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.25 + idx * 0.05 }}
              >
                <p className="font-display font-bold text-lg sm:text-xl text-[var(--text-ink)] tracking-tight tabular">
                  {fact.value}
                </p>
                <p className="mt-0.5 text-xs sm:text-sm text-[var(--text-muted)]">{fact.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <TechMarquee />
    </>
  );
}

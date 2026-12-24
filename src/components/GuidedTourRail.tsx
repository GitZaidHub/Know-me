import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass, Pause, Play, X } from 'lucide-react';

export interface TourChapter {
  id: string;
  label: string;
  caption: string;
}

export const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: 'top',
    label: 'Welcome',
    caption: 'Interactive overview & 3D architecture inspector — try Run Trace.',
  },
  {
    id: 'projects',
    label: 'Projects',
    caption: 'Three real systems: Twiggy-Genie, LLM Fallback Gateway, and MockMate AI.',
  },
  {
    id: 'playground',
    label: 'Play Lab',
    caption: 'Play Architect Sprint — 6 real stack & AI decisions from my projects.',
  },
  {
    id: 'about',
    label: 'About',
    caption: 'B.Tech CS (2026) building reliable backends and practical AI workflows.',
  },
  {
    id: 'skills',
    label: 'Skills',
    caption: 'Click any stack category to jump straight to the matching projects.',
  },
  {
    id: 'experience',
    label: 'Experience',
    caption: 'Frontend Development Intern at Rannlab Technologies (Feb – Apr 2025).',
  },
  {
    id: 'contact',
    label: 'Contact',
    caption: 'Copy my email or open the quick message composer to connect.',
  },
];

interface GuidedTourRailProps {
  tourActive: boolean;
  onStopTour: () => void;
}

export default function GuidedTourRail({ tourActive, onStopTour }: GuidedTourRailProps) {
  const [activeId, setActiveId] = useState('top');
  const [paused, setPaused] = useState(false);

  // Scrollspy tracking active section smoothly
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    TOUR_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(chapter.id);
            }
          });
        },
        { rootMargin: '-38% 0px -48% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const currentIndex = Math.max(
    0,
    TOUR_CHAPTERS.findIndex((c) => c.id === activeId)
  );
  const currentChapter = TOUR_CHAPTERS[currentIndex];

  const goToIndex = (index: number) => {
    const wrapped = (index + TOUR_CHAPTERS.length) % TOUR_CHAPTERS.length;
    const target = TOUR_CHAPTERS[wrapped];
    setActiveId(target.id);
    document.getElementById(target.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Auto-advance when Guided Tour is running and not paused
  useEffect(() => {
    if (!tourActive || paused) return;
    const timer = window.setInterval(() => {
      if (currentIndex >= TOUR_CHAPTERS.length - 1) {
        onStopTour();
        return;
      }
      goToIndex(currentIndex + 1);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [tourActive, paused, currentIndex, onStopTour]);

  useEffect(() => {
    if (tourActive) {
      setPaused(false);
    }
  }, [tourActive]);

  return (
    <>
      {/* Desktop right-side floating glass scrollspy rail */}
      <nav
        aria-label="Page chapters"
        className="hidden xl:flex fixed right-5 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2"
      >
        <div className="glass-strong rounded-full py-3 px-2 flex flex-col items-center gap-2.5">
          {TOUR_CHAPTERS.map((chapter) => {
            const active = activeId === chapter.id;
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => goToIndex(TOUR_CHAPTERS.findIndex((c) => c.id === chapter.id))}
                aria-label={`Jump to ${chapter.label}`}
                title={chapter.label}
                className="group relative flex items-center justify-center w-5 h-5 cursor-pointer"
              >
                <span
                  className={`pointer-events-none absolute right-8 px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap glass-strong text-[var(--text-ink)] transition-all duration-150 ${
                    active
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
                  }`}
                >
                  {chapter.label}
                </span>
                <span
                  className={`rounded-full transition-all duration-200 ${
                    active
                      ? 'w-2.5 h-5 bg-[var(--accent-main)] shadow-[0_0_12px_rgba(var(--accent-rgb),0.7)]'
                      : 'w-2 h-2 bg-[var(--text-muted)]/45 group-hover:bg-[var(--accent-main)]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>

      {/* Active Guided Tour floating caption HUD */}
      <AnimatePresence>
        {tourActive && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-xl"
          >
            <div className="glass-strong rounded-2xl px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-xl bg-[var(--accent-soft)] text-[var(--accent-main)] flex items-center justify-center shrink-0">
                  <Compass className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[var(--text-ink)] flex items-center gap-2">
                    <span>
                      {currentIndex + 1}/{TOUR_CHAPTERS.length} · {currentChapter.label}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--accent-main)]">
                      {paused ? 'Paused' : 'Guided Tour'}
                    </span>
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)] truncate">
                    {currentChapter.caption}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => goToIndex(currentIndex - 1)}
                  aria-label="Previous chapter"
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Resume tour' : 'Pause tour'}
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--accent-main)] bg-[var(--accent-soft)] hover:opacity-90 cursor-pointer"
                >
                  {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => goToIndex(currentIndex + 1)}
                  aria-label="Next chapter"
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onStopTour}
                  aria-label="Exit guided tour"
                  className="w-7 h-7 rounded-lg inline-flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer ml-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

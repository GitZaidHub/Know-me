import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';

interface ChallengeQuestion {
  id: string;
  projectTag: string;
  ticket: string;
  options: { key: string; label: string; sub: string }[];
  correctIndex: number;
  explanation: string;
}

const QUESTIONS: ChallengeQuestion[] = [
  {
    id: 'q1',
    projectTag: 'Twiggy-Genie',
    ticket: 'How should the AI assistant search restaurants and trigger structured order tools reliably?',
    options: [
      { key: '1', label: 'MCP Server Integration', sub: 'Structured tool-calling contract' },
      { key: '2', label: 'Hardcoded Regex Only', sub: 'Static string matching' },
      { key: '3', label: 'Client-side localStorage', sub: 'No backend search layer' },
    ],
    correctIndex: 0,
    explanation: 'Twiggy-Genie uses MCP server integration to bridge natural-language intents to restaurant, menu, and order APIs.',
  },
  {
    id: 'q2',
    projectTag: 'LLM Fallback Gateway',
    ticket: 'Your primary LLM API suddenly returns HTTP 429 (rate limit). Best resilience move?',
    options: [
      { key: '1', label: 'Crash the request loudly', sub: 'Return 500 to the user' },
      { key: '2', label: 'Automatic Provider Fallback', sub: 'Retry on secondary LLM route' },
      { key: '3', label: 'Infinite tight retry loop', sub: 'Hammer the blocked API' },
    ],
    correctIndex: 1,
    explanation: 'The Fallback Gateway catches retryable upstream errors and switches automatically to a healthy provider.',
  },
  {
    id: 'q3',
    projectTag: 'MockMate AI',
    ticket: 'Where are candidate interview responses persisted for history and review?',
    options: [
      { key: '1', label: 'Browser Session Cookies', sub: 'Max 4KB temporary data' },
      { key: '2', label: 'MongoDB Database', sub: 'Document session & response store' },
      { key: '3', label: 'URL Query Parameters', sub: 'Unstructured public strings' },
    ],
    correctIndex: 1,
    explanation: 'MockMate AI pairs Next.js, Node.js, and Gemini API with MongoDB to store responses, feedback, and ratings.',
  },
  {
    id: 'q4',
    projectTag: 'Twiggy-Genie',
    ticket: 'Which stack stores relational user preferences & orders with type-safe queries?',
    options: [
      { key: '1', label: 'PostgreSQL + Drizzle ORM', sub: 'Typed SQL schema & queries' },
      { key: '2', label: 'Flat CSV Text Files', sub: 'Manual file locking' },
      { key: '3', label: 'Window Global State', sub: 'Lost on page refresh' },
    ],
    correctIndex: 0,
    explanation: 'Twiggy-Genie uses PostgreSQL with Drizzle ORM for typed relational queries across users, menus, and orders.',
  },
  {
    id: 'q5',
    projectTag: 'Rannlab Internship',
    ticket: 'Building data tables over large API datasets — which pattern keeps the UI fast?',
    options: [
      { key: '1', label: 'Fetch 100k rows once', sub: 'Filter everything in browser' },
      { key: '2', label: 'Server-side Filter & Pagination', sub: 'Query only the visible page' },
      { key: '3', label: 'Render inside hidden iframes', sub: 'No pagination controls' },
    ],
    correctIndex: 1,
    explanation: 'At Rannlab Technologies, I built data tables with server-side filtering, pagination, and search via REST APIs.',
  },
  {
    id: 'q6',
    projectTag: 'Twiggy-Genie',
    ticket: 'How do you verify your AI food assistant understands varied user cravings accurately?',
    options: [
      { key: '1', label: 'Hope prompts always work', sub: 'No systematic checks' },
      { key: '2', label: 'Intent Accuracy Eval Framework', sub: 'Test queries against expectations' },
      { key: '3', label: 'Disable natural language input', sub: 'Only show dropdowns' },
    ],
    correctIndex: 1,
    explanation: 'Twiggy-Genie includes an evaluation framework dedicated to testing AI intent accuracy systematically.',
  },
];

function getRank(score: number) {
  if (score >= 520) return 'AI Architect';
  if (score >= 340) return 'Full-Stack Pro';
  if (score >= 180) return 'Sharp Builder';
  return 'Curious Explorer';
}

export default function RouterGame() {
  const [phase, setPhase] = useState<'idle' | 'playing' | 'finished'>('idle');
  const [qIndex, setQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [highScore, setHighScore] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const raw = window.localStorage.getItem('mz-architect-highscore');
    return raw ? Number(raw) || 0 : 0;
  });

  const current = QUESTIONS[qIndex];
  const isCorrect = picked !== null && picked === current.correctIndex;

  const startSprint = () => {
    setQIndex(0);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setPicked(null);
    setPhase('playing');
  };

  const handleAnswer = useCallback(
    (optionIdx: number) => {
      if (phase !== 'playing' || picked !== null) return;
      setPicked(optionIdx);
      const ok = optionIdx === current.correctIndex;
      if (ok) {
        setCorrectCount((c) => c + 1);
        setStreak((s) => {
          const next = s + 1;
          const mult = next >= 4 ? 2 : 1;
          setScore((sc) => sc + 100 * mult);
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [phase, picked, current.correctIndex]
  );

  const handleNext = useCallback(() => {
    if (qIndex + 1 >= QUESTIONS.length) {
      setPhase('finished');
    } else {
      setQIndex((i) => i + 1);
      setPicked(null);
    }
  }, [qIndex]);

  // Save high score when finished
  useEffect(() => {
    if (phase === 'finished' && score > highScore) {
      setHighScore(score);
      window.localStorage.setItem('mz-architect-highscore', String(score));
    }
  }, [phase, score, highScore]);

  // Keyboard controls: 1/2/3 to pick, Enter/Space for next
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (picked === null) {
        if (e.key === '1') handleAnswer(0);
        if (e.key === '2') handleAnswer(1);
        if (e.key === '3') handleAnswer(2);
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, picked, handleAnswer, handleNext]);

  const progressPct = ((qIndex + (picked !== null ? 1 : 0)) / QUESTIONS.length) * 100;

  return (
    <section id="playground" className="relative py-20 lg:py-24 overflow-hidden">
      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-main)] mb-2">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              Interactive Developer Challenge
            </p>
            <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.12]">
              Architect Sprint: Ship my real stack
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Solve 6 quick engineering tickets pulled straight from my real projects — Twiggy-Genie, LLM Fallback Gateway, MockMate AI, and Rannlab. Use clicks or keys{' '}
              <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">1</span>{' '}
              <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">2</span>{' '}
              <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-hairline)]">3</span>!
            </p>
          </div>

          <div className="flex items-center gap-5 text-sm shrink-0">
            <div>
              <p className="text-[11px] font-mono text-[var(--text-muted)]">Best Score</p>
              <p className="font-display font-bold text-xl text-[var(--text-ink)] tabular inline-flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" aria-hidden="true" />
                {highScore}
              </p>
            </div>
          </div>
        </div>

        {/* Frosted-glass game frame */}
        <div className="glass-card rounded-[32px] overflow-hidden">
          {/* HUD Bar */}
          <div className="px-5 sm:px-8 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm font-mono tabular">
              <span className="text-[var(--text-secondary)]">
                Score: <strong className="text-[var(--text-ink)]">{score}</strong>
              </span>
              <span className="text-[var(--text-secondary)] inline-flex items-center gap-1">
                <Flame className={`w-3.5 h-3.5 ${streak >= 3 ? 'text-orange-500' : 'text-[var(--text-muted)]'}`} />
                Streak: <strong className="text-[var(--text-ink)]">{streak}</strong>
                {streak >= 4 && <span className="ml-1 font-bold text-[var(--accent-main)]">2x</span>}
              </span>
              <span className="text-[var(--text-secondary)]">
                Ticket: <strong className="text-[var(--text-ink)]">{phase === 'idle' ? 0 : qIndex + 1}/{QUESTIONS.length}</strong>
              </span>
            </div>

            <div className="w-32 sm:w-44 h-2 rounded-full bg-[var(--bg-subtle)] border border-[var(--border-hairline)] overflow-hidden">
              <motion.div
                className="h-full bg-[var(--accent-main)] origin-left rounded-full"
                animate={{ scaleX: phase === 'idle' ? 0 : phase === 'finished' ? 1 : progressPct / 100 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Interactive Board */}
          <div className="p-6 sm:p-10 curved-wash min-h-[320px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {phase === 'idle' && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="py-4 flex flex-col items-center text-center max-w-lg mx-auto"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-main)] flex items-center justify-center mb-5 animate-float">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text-ink)]">
                    Think like a Full-Stack AI Engineer
                  </h3>
                  <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed">
                    Match 6 real product decisions to the exact technology or pattern used in my portfolio. Every answer unlocks a quick behind-the-scenes note!
                  </p>
                  <button
                    type="button"
                    onClick={startSprint}
                    className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] transition-transform active:scale-95 shadow-lg cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Start Sprint (6 Tickets)
                  </button>
                </motion.div>
              )}

              {phase === 'playing' && (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -18 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-6"
                >
                  <div>
                    <p className="text-xs font-mono font-semibold text-[var(--accent-main)] mb-1.5">
                      {current.projectTag}
                    </p>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-ink)] leading-snug max-w-3xl">
                      {current.ticket}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {current.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const right = idx === current.correctIndex;
                      const reveal = picked !== null;

                      let stateClass =
                        'glass-strong hover:border-[var(--accent-main)] text-[var(--text-ink)]';
                      if (reveal && right) {
                        stateClass = 'border-emerald-500 bg-emerald-500/15 text-[var(--text-ink)]';
                      } else if (reveal && chosen && !right) {
                        stateClass = 'border-rose-500 bg-rose-500/15 text-[var(--text-ink)]';
                      } else if (reveal) {
                        stateClass = 'opacity-55 glass-card';
                      }

                      return (
                        <motion.button
                          key={opt.key}
                          type="button"
                          disabled={reveal}
                          whileHover={reveal ? undefined : { y: -2 }}
                          whileTap={reveal ? undefined : { scale: 0.97 }}
                          onClick={() => handleAnswer(idx)}
                          className={`rounded-2xl border p-5 text-left transition-all cursor-pointer disabled:cursor-default ${stateClass}`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-2.5">
                            <span className="font-mono text-[11px] text-[var(--text-muted)]">
                              Key [{opt.key}]
                            </span>
                            {reveal && right && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            )}
                            {reveal && chosen && !right && (
                              <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                            )}
                          </div>
                          <p className="font-display font-bold text-base text-[var(--text-ink)]">
                            {opt.label}
                          </p>
                          <p className="text-xs text-[var(--text-secondary)] mt-1">{opt.sub}</p>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Instant explanation + Next button */}
                  <AnimatePresence>
                    {picked !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="rounded-2xl glass-strong p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <p
                            className={`text-xs font-mono font-bold mb-0.5 ${
                              isCorrect ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'
                            }`}
                          >
                            {isCorrect ? 'Nice call! Shipped.' : 'Close! Better architecture:'}
                          </p>
                          <p className="text-sm text-[var(--text-secondary)]">{current.explanation}</p>
                        </div>
                        <button
                          type="button"
                          onClick={handleNext}
                          className="px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {qIndex + 1 >= QUESTIONS.length ? 'See Result →' : 'Next Ticket →'}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {phase === 'finished' && (
                <motion.div
                  key="finished"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-4 flex flex-col items-center text-center max-w-md mx-auto"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-main)] flex items-center justify-center mb-4">
                    <Trophy className="w-7 h-7" />
                  </div>
                  <p className="text-xs font-mono font-semibold text-[var(--accent-main)]">
                    Rank Unlocked: {getRank(score)}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-3xl text-[var(--text-ink)] tabular">
                    {score} pts · {correctCount}/{QUESTIONS.length}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-secondary)] leading-relaxed">
                    You just stepped through the exact architecture choices behind my featured projects and internship work.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={startSprint}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Play Again
                    </button>
                    <a
                      href="#projects"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[var(--text-ink)] glass-strong hover:border-[var(--accent-main)] transition-colors"
                    >
                      Explore Projects
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

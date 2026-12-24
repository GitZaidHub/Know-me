import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { useTheme, type AccentTheme } from '../context/ThemeContext';

interface DevTerminalModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResumeStudio: () => void;
}

interface LogLine {
  id: number;
  kind: 'cmd' | 'out' | 'accent' | 'error';
  text: string;
}

const WELCOME_LINES: Omit<LogLine, 'id'>[] = [
  { kind: 'accent', text: 'Welcome to zaid@portfolio — interactive developer shell' },
  { kind: 'out', text: 'Type "help" to list commands (try: projects, skills, theme violet, play).' },
];

export default function DevTerminalModal({
  open,
  onClose,
  onOpenResumeStudio,
}: DevTerminalModalProps) {
  const { setAccent, setMode } = useTheme();
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<LogLine[]>(() =>
    WELCOME_LINES.map((l, i) => ({ ...l, id: i + 1 }))
  );
  const counter = useRef(10);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const append = (entries: Omit<LogLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((entry) => {
        counter.current += 1;
        return { ...entry, id: counter.current };
      }),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const [cmd, arg] = trimmed.toLowerCase().split(/\s+/);

    const out: Omit<LogLine, 'id'>[] = [{ kind: 'cmd', text: `~/zaid $ ${trimmed}` }];

    switch (cmd) {
      case 'help':
        out.push(
          { kind: 'accent', text: 'Available commands:' },
          { kind: 'out', text: '  whoami       — quick background summary' },
          { kind: 'out', text: '  projects     — list featured systems & links' },
          { kind: 'out', text: '  skills       — full tech stack by category' },
          { kind: 'out', text: '  experience   — Rannlab Technologies internship' },
          { kind: 'out', text: '  theme <name> — cobalt | emerald | tangerine | violet' },
          { kind: 'out', text: '  mode <m>     — dark | light' },
          { kind: 'out', text: '  play         — jump to Architect Sprint challenge' },
          { kind: 'out', text: '  resume       — open Resume Studio' },
          { kind: 'out', text: '  contact      — email, GitHub & LinkedIn' },
          { kind: 'out', text: '  clear / exit — clear screen or close shell' }
        );
        break;
      case 'whoami':
        out.push(
          { kind: 'accent', text: `${PROFILE.name} — ${PROFILE.role}` },
          { kind: 'out', text: 'B.Tech Computer Science graduate (2026).' },
          { kind: 'out', text: PROFILE.intro }
        );
        break;
      case 'projects':
        PROJECTS.forEach((p) => {
          out.push({
            kind: 'accent',
            text: `${p.index}. ${p.title} (${p.categoryLabel})`,
          });
          out.push({
            kind: 'out',
            text: `   ${p.subtitle} | Stack: ${p.tech.slice(0, 5).join(', ')}`,
          });
        });
        break;
      case 'skills':
        SKILL_GROUPS.forEach((g) => {
          out.push({ kind: 'out', text: `• ${g.title}: ${g.skills.join(', ')}` });
        });
        break;
      case 'experience':
        out.push({
          kind: 'accent',
          text: `${PROFILE.experience.role} @ ${PROFILE.experience.company} (${PROFILE.experience.period})`,
        });
        PROFILE.experience.bullets.forEach((b) => out.push({ kind: 'out', text: `  - ${b}` }));
        break;
      case 'contact':
        out.push(
          { kind: 'out', text: `Email:    ${PROFILE.email}` },
          { kind: 'out', text: `GitHub:   ${PROFILE.github}` },
          { kind: 'out', text: `LinkedIn: ${PROFILE.linkedin}` }
        );
        break;
      case 'theme': {
        const valid: AccentTheme[] = ['cobalt', 'emerald', 'tangerine', 'violet'];
        if (arg && valid.includes(arg as AccentTheme)) {
          setAccent(arg as AccentTheme);
          out.push({ kind: 'accent', text: `Theme switched → ${arg}` });
        } else {
          out.push({ kind: 'error', text: 'Usage: theme cobalt | emerald | tangerine | violet' });
        }
        break;
      }
      case 'mode':
        if (arg === 'light' || arg === 'dark') {
          setMode(arg);
          out.push({ kind: 'accent', text: `Appearance switched → ${arg}` });
        } else {
          out.push({ kind: 'error', text: 'Usage: mode dark | light' });
        }
        break;
      case 'play':
        onClose();
        document.getElementById('playground')?.scrollIntoView({ behavior: 'smooth' });
        return;
      case 'resume':
        onClose();
        onOpenResumeStudio();
        return;
      case 'clear':
        setLines([]);
        return;
      case 'exit':
        onClose();
        return;
      default:
        out.push({ kind: 'error', text: `Command not found: "${cmd}". Type "help" for available commands.` });
    }

    append(out);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Interactive developer terminal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#090F1E]/90 backdrop-blur-2xl shadow-[0_32px_90px_-16px_rgba(0,0,0,0.7)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-3.5 border-b border-white/10 bg-white/[0.03] flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                <Terminal className="w-4 h-4" style={{ color: 'var(--accent-main)' }} />
                <span>zaid@portfolio — interactive shell</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Output area */}
            <div className="p-5 h-[320px] sm:h-[360px] overflow-y-auto font-mono text-xs sm:text-[13px] leading-relaxed space-y-1.5">
              {lines.map((line) => (
                <p
                  key={line.id}
                  className={
                    line.kind === 'cmd'
                      ? 'text-white font-semibold mt-2 first:mt-0'
                      : line.kind === 'accent'
                        ? 'font-medium'
                        : line.kind === 'error'
                          ? 'text-rose-400'
                          : 'text-slate-300 whitespace-pre-wrap'
                  }
                  style={line.kind === 'accent' ? { color: 'var(--accent-secondary)' } : undefined}
                >
                  {line.text}
                </p>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick suggestion chips + input */}
            <div className="px-5 pb-4 pt-3 border-t border-white/10 bg-white/[0.02] space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {['help', 'projects', 'skills', 'theme violet', 'play', 'resume'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono text-slate-300 bg-white/5 hover:bg-white/15 border border-white/10 transition-colors cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex items-center gap-2 font-mono text-sm">
                <span className="shrink-0 text-xs" style={{ color: 'var(--accent-main)' }}>
                  ~/zaid $
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='type a command (e.g. "help")'
                  autoComplete="off"
                  className="flex-1 bg-transparent text-white placeholder:text-slate-500 focus:outline-none text-xs sm:text-sm"
                />
              </form>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

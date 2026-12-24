import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Copy,
  Download,
  FileText,
  Gamepad2,
  Moon,
  Palette,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';
import { ACCENT_PRESETS, useTheme } from '../context/ThemeContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenProject: (project: Project) => void;
  onDownloadResume: () => void;
  onPreviewResume: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon: typeof ArrowRight;
  action: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  onOpenProject,
  onDownloadResume,
  onPreviewResume,
  onCopyEmail,
}: CommandPaletteProps) {
  const { mode, toggleMode, setAccent } = useTheme();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const jump = (id: string) => () => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const base: CommandItem[] = [
      { id: 'nav-projects', group: 'Navigate', label: 'Featured Projects', hint: '#projects', icon: ArrowRight, action: jump('projects') },
      { id: 'nav-lab', group: 'Navigate', label: 'Play Architect Sprint Challenge', hint: '#playground', icon: Gamepad2, action: jump('playground') },
      { id: 'nav-about', group: 'Navigate', label: 'About Me', hint: '#about', icon: ArrowRight, action: jump('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Skills', hint: '#skills', icon: ArrowRight, action: jump('skills') },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience & Education', hint: '#experience', icon: ArrowRight, action: jump('experience') },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact Section', hint: '#contact', icon: ArrowRight, action: jump('contact') },

      ...PROJECTS.map((project) => ({
        id: `proj-${project.id}`,
        group: 'Case Studies',
        label: project.title,
        hint: project.categoryLabel,
        icon: ArrowRight,
        action: () => {
          onClose();
          onOpenProject(project);
        },
      })),

      {
        id: 'act-resume-preview',
        group: 'Actions',
        label: 'Open Resume Studio (Themes & PDF)',
        hint: 'Interactive',
        icon: FileText,
        action: () => {
          onClose();
          onPreviewResume();
        },
      },
      {
        id: 'act-resume-dl',
        group: 'Actions',
        label: 'Download ATS Resume PDF',
        hint: 'Quick PDF',
        icon: Download,
        action: () => {
          onClose();
          onDownloadResume();
        },
      },
      {
        id: 'act-copy-email',
        group: 'Actions',
        label: `Copy email (${PROFILE.email})`,
        icon: Copy,
        action: () => {
          onClose();
          onCopyEmail();
        },
      },
      {
        id: 'theme-mode',
        group: 'Theme',
        label: mode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: mode === 'dark' ? 'Currently Dark' : 'Currently Light',
        icon: mode === 'dark' ? Sun : Moon,
        action: () => {
          toggleMode();
          onClose();
        },
      },
      ...ACCENT_PRESETS.map((preset) => ({
        id: `accent-${preset.id}`,
        group: 'Theme',
        label: `Set accent: ${preset.label}`,
        hint: preset.hex,
        icon: Palette,
        action: () => {
          setAccent(preset.id);
          onClose();
        },
      })),
    ];

    return base;
  }, [mode, onClose, onCopyEmail, onDownloadResume, onOpenProject, onPreviewResume, setAccent, toggleMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        (i.hint && i.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, filtered.length - 1)));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose, filtered, activeIndex]);

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-xl rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
              <Search className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, theme, or game..."
                className="w-full bg-transparent text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="p-1 rounded-md text-[var(--text-muted)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching commands for “{query}”.
                </p>
              ) : (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={item.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[var(--accent-soft)] text-[var(--text-ink)]'
                          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            active ? 'text-[var(--accent-main)]' : 'text-[var(--text-muted)]'
                          }`}
                        />
                        <span className="text-sm font-medium truncate">{item.label}</span>
                      </div>
                      <span className="text-[11px] font-mono text-[var(--text-muted)] shrink-0">
                        {item.hint ?? item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/60 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
              <span>↑↓ navigate · Enter select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

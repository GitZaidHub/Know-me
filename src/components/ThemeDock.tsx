import { Command, Compass, Gamepad2, Moon, Sun, Terminal } from 'lucide-react';
import { ACCENT_PRESETS, useTheme } from '../context/ThemeContext';

interface ThemeDockProps {
  onOpenCommand: () => void;
  onOpenTerminal: () => void;
  onToggleTour: () => void;
  tourActive: boolean;
}

export default function ThemeDock({
  onOpenCommand,
  onOpenTerminal,
  onToggleTour,
  tourActive,
}: ThemeDockProps) {
  const { mode, accent, toggleMode, setAccent } = useTheme();

  return (
    <div
      aria-label="Theme and quick tools"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 glass-strong flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-2 rounded-full"
    >
      {/* Accent color dots */}
      <div className="flex items-center gap-1.5 pr-2 border-r border-[var(--border-hairline)]">
        {ACCENT_PRESETS.map((preset) => {
          const active = accent === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => setAccent(preset.id)}
              title={`Switch accent to ${preset.label}`}
              aria-label={`Set ${preset.label} accent theme`}
              aria-pressed={active}
              className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full transition-transform cursor-pointer ${
                active
                  ? 'scale-110 ring-2 ring-offset-2 ring-offset-[var(--bg-canvas)] ring-[var(--text-ink)]'
                  : 'opacity-80 hover:opacity-100 hover:scale-105'
              }`}
              style={{ backgroundColor: mode === 'dark' ? preset.darkHex : preset.hex }}
            />
          );
        })}
      </div>

      {/* Light / Dark Mode */}
      <button
        type="button"
        onClick={toggleMode}
        aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        title={mode === 'dark' ? 'Light mode' : 'Dark mode'}
        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
      >
        {mode === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      {/* Guided Tour button */}
      <button
        type="button"
        onClick={onToggleTour}
        aria-label={tourActive ? 'Stop guided tour' : 'Start guided tour'}
        title={tourActive ? 'Stop guided tour' : 'Start guided tour'}
        className={`inline-flex items-center gap-1 px-2.5 h-8 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          tourActive
            ? 'bg-[var(--accent-main)] text-white'
            : 'text-[var(--text-secondary)] hover:text-[var(--accent-main)] hover:bg-[var(--bg-subtle)]'
        }`}
      >
        <Compass className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Tour</span>
      </button>

      {/* Interactive Terminal */}
      <button
        type="button"
        onClick={onOpenTerminal}
        aria-label="Open developer terminal"
        title="Interactive terminal"
        className="inline-flex items-center justify-center w-8 h-8 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-main)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
      >
        <Terminal className="w-4 h-4" />
      </button>

      {/* Play Lab jump */}
      <a
        href="#playground"
        aria-label="Play Architect Sprint challenge"
        title="Play Architect Sprint"
        className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full text-[var(--text-secondary)] hover:text-[var(--accent-main)] hover:bg-[var(--bg-subtle)] transition-colors"
      >
        <Gamepad2 className="w-4 h-4" />
      </a>

      {/* Command Palette */}
      <button
        type="button"
        onClick={onOpenCommand}
        aria-label="Open command palette"
        className="inline-flex items-center gap-1 pl-2.5 pr-2.5 py-1.5 rounded-full text-[11px] font-mono font-medium text-[var(--text-ink)] bg-[var(--bg-subtle)] hover:bg-[var(--accent-soft)] hover:text-[var(--accent-main)] transition-colors cursor-pointer whitespace-nowrap"
      >
        <Command className="w-3 h-3" aria-hidden="true" />
        <span>K</span>
      </button>
    </div>
  );
}

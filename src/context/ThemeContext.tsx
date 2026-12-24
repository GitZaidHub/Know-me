import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type ColorMode = 'light' | 'dark';
export type AccentTheme = 'cobalt' | 'emerald' | 'tangerine' | 'violet';

export interface AccentPreset {
  id: AccentTheme;
  label: string;
  hex: string;
  darkHex: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  { id: 'cobalt', label: 'Cobalt', hex: '#2563EB', darkHex: '#3B82F6' },
  { id: 'emerald', label: 'Emerald', hex: '#059669', darkHex: '#10B981' },
  { id: 'tangerine', label: 'Tangerine', hex: '#EA580C', darkHex: '#F97316' },
  { id: 'violet', label: 'Violet', hex: '#7C3AED', darkHex: '#8B5CF6' },
];

interface ThemeContextValue {
  mode: ColorMode;
  accent: AccentTheme;
  accentHex: string;
  toggleMode: () => void;
  setMode: (mode: ColorMode) => void;
  setAccent: (accent: AccentTheme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ColorMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem('mz-theme-mode');
    return saved === 'light' || saved === 'dark' ? saved : 'dark';
  });

  const [accent, setAccent] = useState<AccentTheme>(() => {
    if (typeof window === 'undefined') return 'cobalt';
    const saved = window.localStorage.getItem('mz-theme-accent');
    return saved === 'cobalt' || saved === 'emerald' || saved === 'tangerine' || saved === 'violet'
      ? saved
      : 'cobalt';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', mode === 'dark');
    root.setAttribute('data-accent', accent);
    window.localStorage.setItem('mz-theme-mode', mode);
    window.localStorage.setItem('mz-theme-accent', accent);
  }, [mode, accent]);

  const preset = ACCENT_PRESETS.find((p) => p.id === accent) ?? ACCENT_PRESETS[0];
  const accentHex = mode === 'dark' ? preset.darkHex : preset.hex;

  return (
    <ThemeContext.Provider
      value={{
        mode,
        accent,
        accentHex,
        toggleMode: () => setMode((m) => (m === 'dark' ? 'light' : 'dark')),
        setMode,
        setAccent,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

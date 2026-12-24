import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Download, LayoutTemplate, Palette, X } from 'lucide-react';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';
import { useTheme } from '../context/ThemeContext';
import {
  RESUME_THEMES,
  downloadAtsResumePdf,
  type ResumeLayoutId,
  type ResumeThemeId,
} from '../utils/generateResumePdf';

interface ResumePreviewModalProps {
  open: boolean;
  onClose: () => void;
  onDownloaded: (themeLabel: string) => void;
}

export default function ResumePreviewModal({
  open,
  onClose,
  onDownloaded,
}: ResumePreviewModalProps) {
  const { accent: siteAccent } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState<ResumeThemeId>(siteAccent);
  const [layout, setLayout] = useState<ResumeLayoutId>('modern');

  // Sync default resume accent whenever the modal opens fresh
  useEffect(() => {
    if (open) {
      setSelectedTheme(siteAccent);
    }
  }, [open, siteAccent]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const theme = RESUME_THEMES.find((t) => t.id === selectedTheme) ?? RESUME_THEMES[0];
  const isModern = layout === 'modern';

  const handleDownload = () => {
    downloadAtsResumePdf({ themeId: selectedTheme, layout });
    onDownloaded(theme.label);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-studio-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl bg-[var(--bg-canvas)] border border-[var(--border-hairline)] shadow-2xl"
          >
            {/* Top Toolbar */}
            <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
              <div>
                <h3 id="resume-studio-title" className="font-display font-bold text-base sm:text-lg text-[var(--text-ink)]">
                  Resume Studio
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Pick a theme &amp; layout — exported PDF matches your exact choice
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white rounded-lg transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                  style={{ backgroundColor: theme.accent }}
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  Download {theme.label} PDF
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume studio"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Interactive Controls Bar */}
            <div className="px-5 sm:px-6 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              {/* Theme swatches */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] mr-1">
                  <Palette className="w-3.5 h-3.5" />
                  Accent Theme
                </span>
                {RESUME_THEMES.map((item) => {
                  const active = item.id === selectedTheme;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTheme(item.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--text-ink)] bg-[var(--bg-subtle)] text-[var(--text-ink)]'
                          : 'border-[var(--border-hairline)] text-[var(--text-secondary)] hover:border-[var(--text-muted)]'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full shrink-0 flex items-center justify-center"
                        style={{ backgroundColor: item.accent }}
                      >
                        {active && <Check className="w-2 h-2 text-white stroke-[3]" />}
                      </span>
                      <span className="hidden md:inline">{item.label.split(' ')[1]}</span>
                    </button>
                  );
                })}
              </div>

              {/* Layout mode selector */}
              <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-hairline)] self-start sm:self-auto">
                <span className="px-2 text-[11px] font-medium text-[var(--text-muted)] hidden lg:inline-flex items-center gap-1">
                  <LayoutTemplate className="w-3 h-3" />
                  Layout
                </span>
                <button
                  type="button"
                  onClick={() => setLayout('modern')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    isModern
                      ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  Modern Editorial
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('ats-classic')}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    !isModern
                      ? 'bg-[var(--bg-surface)] text-[var(--text-ink)] shadow-xs'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                  }`}
                >
                  Classic ATS
                </button>
              </div>
            </div>

            {/* Live Paper Sheet Preview (Always crisp white paper like real PDF) */}
            <div className="p-4 sm:p-8 flex justify-center">
              <motion.div
                key={`${selectedTheme}-${layout}`}
                initial={{ opacity: 0.7, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[720px] bg-white border border-slate-300 shadow-lg overflow-hidden text-slate-900"
              >
                {isModern && (
                  <div className="h-2 w-full" style={{ backgroundColor: theme.accent }} />
                )}

                <div className="px-6 sm:px-10 py-8 space-y-5 text-[12.5px] leading-relaxed">
                  {/* Header */}
                  <header
                    className={`pb-4 border-b ${isModern ? '' : 'text-center border-slate-400'}`}
                    style={isModern ? { borderColor: theme.accent } : undefined}
                  >
                    <h4 className="font-sans font-bold text-2xl tracking-tight text-slate-900">
                      {PROFILE.name}
                    </h4>
                    <p className="text-sm text-slate-600 mt-0.5">Full-Stack Developer | AI Engineer</p>
                    <div
                      className={`mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs ${
                        isModern ? '' : 'justify-center'
                      }`}
                      style={{ color: theme.accent }}
                    >
                      <a href={`mailto:${PROFILE.email}`} className="hover:underline">
                        {PROFILE.email}
                      </a>
                      <span className="text-slate-400">|</span>
                      <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        github.com/GitZaidHub
                      </a>
                      <span className="text-slate-400">|</span>
                      <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        linkedin.com/in/mohd-zaid-9121ab268
                      </a>
                    </div>
                  </header>

                  {/* Summary */}
                  <section>
                    <h5
                      className="font-sans text-[11px] font-bold tracking-wider uppercase pb-1 border-b border-slate-300 mb-2"
                      style={{ color: isModern ? theme.accent : '#0F172A' }}
                    >
                      Summary
                    </h5>
                    <p className="text-slate-700">
                      B.Tech Computer Science graduate (2026) with hands-on internship experience building reusable
                      React.js interfaces and REST-integrated web applications. Focused on full-stack development,
                      backend systems, and applied AI integrations using Node.js, PostgreSQL, MongoDB, Gemini API, and MCP.
                    </p>
                  </section>

                  {/* Skills */}
                  <section>
                    <h5
                      className="font-sans text-[11px] font-bold tracking-wider uppercase pb-1 border-b border-slate-300 mb-2"
                      style={{ color: isModern ? theme.accent : '#0F172A' }}
                    >
                      Technical Skills
                    </h5>
                    <div className="space-y-1 text-slate-700">
                      {SKILL_GROUPS.map((g) => (
                        <p key={g.id}>
                          <span className="font-semibold text-slate-900">{g.title}:</span> {g.skills.join(', ')}
                        </p>
                      ))}
                    </div>
                  </section>

                  {/* Experience */}
                  <section>
                    <h5
                      className="font-sans text-[11px] font-bold tracking-wider uppercase pb-1 border-b border-slate-300 mb-2"
                      style={{ color: isModern ? theme.accent : '#0F172A' }}
                    >
                      Experience
                    </h5>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <p className="font-semibold text-slate-900">
                        {PROFILE.experience.role} — {PROFILE.experience.company}
                      </p>
                      <p className="text-xs text-slate-500 tabular">{PROFILE.experience.period}</p>
                    </div>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-slate-700">
                      {PROFILE.experience.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </section>

                  {/* Projects */}
                  <section>
                    <h5
                      className="font-sans text-[11px] font-bold tracking-wider uppercase pb-1 border-b border-slate-300 mb-2"
                      style={{ color: isModern ? theme.accent : '#0F172A' }}
                    >
                      Featured Projects
                    </h5>
                    <div className="space-y-3">
                      {PROJECTS.map((p) => (
                        <div key={p.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-slate-900">
                              <span className="font-semibold">{p.title}</span>{' '}
                              <span className="text-slate-500">— {p.subtitle}</span>
                            </p>
                            <div className="flex items-center gap-2 text-[11px]" style={{ color: theme.accent }}>
                              {p.liveUrl && (
                                <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                  Live Demo
                                </a>
                              )}
                              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                GitHub
                              </a>
                            </div>
                          </div>
                          <p className="text-[11px] text-slate-500">Stack: {p.tech.join(', ')}</p>
                          <p className="text-slate-700 mt-0.5">{p.summary}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Education */}
                  <section>
                    <h5
                      className="font-sans text-[11px] font-bold tracking-wider uppercase pb-1 border-b border-slate-300 mb-2"
                      style={{ color: isModern ? theme.accent : '#0F172A' }}
                    >
                      Education
                    </h5>
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <p className="font-semibold text-slate-900">{PROFILE.education.degree}</p>
                      <p className="text-xs text-slate-500 tabular">{PROFILE.education.graduation}</p>
                    </div>
                    <p className="text-slate-700 mt-0.5">{PROFILE.education.focus}</p>
                  </section>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

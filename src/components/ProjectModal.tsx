import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';
import { ProjectVisual } from './ProjectPreviews';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-hairline)] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[var(--bg-surface)]/95 backdrop-blur-sm border-b border-[var(--border-hairline)]">
              <div className="min-w-0">
                <p className="text-xs font-medium text-[var(--text-muted)]">
                  <span className="font-mono text-[var(--accent-main)] tabular">{project.index}.</span>{' '}
                  {project.categoryLabel}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  {project.yearNote}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display font-bold text-2xl sm:text-3xl text-[var(--text-ink)] tracking-tight"
                >
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] mt-0.5">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 sm:px-8 py-7 space-y-8">
              <ProjectVisual project={project} compact />

              <div>
                <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-3">
                  System Architecture
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {project.architecture.map((node, idx) => (
                    <div key={node.title} className="relative flex items-center gap-2">
                      <div className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-3">
                        <p className="text-[11px] font-mono text-[var(--accent-main)] tabular">0{idx + 1}</p>
                        <p className="text-sm font-semibold text-[var(--text-ink)] mt-0.5">{node.title}</p>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5">{node.role}</p>
                      </div>
                      {idx < project.architecture.length - 1 && (
                        <ArrowRight aria-hidden="true" className="hidden lg:block w-4 h-4 text-[var(--text-muted)] shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--border-hairline)]">
                <div>
                  <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-2">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
                </div>
                <div>
                  <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-2">
                    Solution
                  </h4>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">{project.solution}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border-hairline)]">
                <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-3">
                  Key Technical Challenges
                </h4>
                <ul className="space-y-2.5">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-main)] shrink-0" aria-hidden="true" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.featureRoadmap ? (
                <div className="pt-4 border-t border-[var(--border-hairline)]">
                  <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-1">
                    Implementation Status
                  </h4>
                  <p className="text-xs text-[var(--text-muted)] mb-4">
                    Separating completed core functionality from planned reliability enhancements.
                  </p>
                  <div className="divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] overflow-hidden">
                    {project.featureRoadmap.map((item) => {
                      const done = item.status === 'implemented';
                      return (
                        <div
                          key={item.label}
                          className="px-4 py-3.5 bg-[var(--bg-subtle)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-ink)]">{item.label}</p>
                            <p className="text-xs text-[var(--text-muted)] mt-0.5">{item.detail}</p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                              done ? 'text-[var(--text-ink)]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {done ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--accent-main)]" aria-hidden="true" />
                                Completed Core
                              </>
                            ) : (
                              <>
                                <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                                Planned
                              </>
                            )}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="pt-4 border-t border-[var(--border-hairline)]">
                  <h4 className="font-display font-semibold text-base text-[var(--text-ink)] mb-3">
                    Core Capabilities
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                        <CheckCircle2 className="w-4 h-4 text-[var(--accent-main)] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-6 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)] mb-1">Technology Stack</p>
                  <p className="text-xs font-mono text-[var(--text-ink)]">{project.tech.join(' · ')}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-lg transition-colors whitespace-nowrap"
                    >
                      Open Live Demo
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[var(--text-ink)] border border-[var(--border-hairline)] hover:border-[var(--accent-main)] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    {project.githubLabel}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

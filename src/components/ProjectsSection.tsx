import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen, Github } from 'lucide-react';
import { PROJECTS, type Project, type ProjectCategory } from '../data/portfolio';
import { ProjectVisual } from './ProjectPreviews';
import { SpotlightCard } from './MotionPrimitives';

interface ProjectsSectionProps {
  onOpenProject: (project: Project) => void;
  highlightedProjectIds?: Project['id'][] | null;
  onClearHighlight?: () => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack-ai', label: 'Full-Stack & AI' },
  { id: 'infrastructure', label: 'AI Infrastructure' },
];

export default function ProjectsSection({
  onOpenProject,
  highlightedProjectIds,
  onClearHighlight,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const visibleProjects = PROJECTS.filter((project) => {
    if (highlightedProjectIds && highlightedProjectIds.length > 0) {
      return highlightedProjectIds.includes(project.id);
    }
    return filter === 'all' || project.category === filter;
  });

  const handleFilterClick = (id: ProjectCategory) => {
    onClearHighlight?.();
    setFilter(id);
  };

  return (
    <section id="projects" className="relative py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header + animated filter tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-[var(--accent-main)] mb-2">Featured Projects</p>
            <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.12]">
              Systems built for real workflows
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              Hover any card for spotlight depth, or click in to explore the full architecture and challenges.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {highlightedProjectIds && highlightedProjectIds.length > 0 && (
              <button
                type="button"
                onClick={onClearHighlight}
                className="text-xs font-medium text-[var(--accent-main)] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                Clear skill filter
              </button>
            )}

            <div
              role="group"
              aria-label="Filter projects by domain"
              className="glass-card inline-flex items-center gap-1 p-1 rounded-full"
            >
              {FILTERS.map((item) => {
                const active = !highlightedProjectIds && filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleFilterClick(item.id)}
                    aria-pressed={active}
                    className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                      active ? 'text-white' : 'text-[var(--text-secondary)] hover:text-[var(--text-ink)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeProjectFilter"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[var(--accent-main)] shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Spotlight frosted-glass project cards */}
        <div className="mt-4 space-y-7">
          {visibleProjects.map((project, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="glass-card rounded-[32px] p-5 sm:p-8 lg:p-10 transition-transform duration-300 hover:-translate-y-0.5 group">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Visual preview column */}
                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                      <button
                        type="button"
                        onClick={() => onOpenProject(project)}
                        aria-label={`Inspect ${project.title} case study`}
                        className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent-main)] rounded-xl"
                      >
                        <ProjectVisual project={project} />
                      </button>
                    </div>

                    {/* Narrative column */}
                    <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[var(--text-muted)]">
                        <span className="font-mono text-[var(--accent-main)] tabular">{project.index}.</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.yearNote}</span>
                      </div>

                      <h3 className="mt-2 font-display font-bold text-[var(--text-ink)] text-2xl sm:text-[28px] tracking-[-0.025em] leading-tight">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">{project.subtitle}</p>

                      <p className="mt-4 text-[15px] leading-[1.65] text-[var(--text-secondary)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[var(--border-hairline)]">
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-ink)] mb-1">Problem</p>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                            {project.problem}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-[var(--text-ink)] mb-1">Solution</p>
                          <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-3">
                            {project.solution}
                          </p>
                        </div>
                      </div>

                      {project.honestNote && (
                        <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] bg-[var(--bg-subtle)] border border-[var(--border-hairline)] rounded-lg px-3.5 py-2.5">
                          <span className="font-semibold text-[var(--text-ink)]">Project scope note:</span>{' '}
                          {project.honestNote}
                        </p>
                      )}

                      <p className="mt-5 text-xs font-mono text-[var(--text-muted)] leading-relaxed">
                        {project.tech.join(' · ')}
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenProject(project)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-lg transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
                        >
                          <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                          Read Case Study
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[var(--text-ink)] bg-[var(--bg-surface)] border border-[var(--border-hairline)] hover:border-[var(--accent-main)] rounded-lg transition-colors whitespace-nowrap"
                          >
                            Live Demo
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        )}

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-ink)] transition-colors whitespace-nowrap"
                        >
                          <Github className="w-3.5 h-3.5" aria-hidden="true" />
                          {project.githubLabel}
                        </a>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { ArrowRight, FileText, GraduationCap } from 'lucide-react';
import { PROFILE, SKILL_GROUPS, type Project } from '../data/portfolio';
import { SpotlightCard } from './MotionPrimitives';

interface AboutSkillsExperienceProps {
  onSelectSkillProjects: (projectIds: Project['id'][]) => void;
  onPreviewResume: () => void;
}

export default function AboutSkillsExperience({
  onSelectSkillProjects,
  onPreviewResume,
}: AboutSkillsExperienceProps) {
  return (
    <>
      {/* About Section */}
      <section id="about" className="relative py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="glass-card rounded-[32px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4">
              <p className="text-sm font-medium text-[var(--accent-main)] mb-2">About Me</p>
              <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.12]">
                Engineering products from schema to interface
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8 space-y-5"
            >
              {PROFILE.aboutParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-[16.5px] leading-[1.72] text-[var(--text-secondary)] max-w-[66ch]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-5 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[var(--border-hairline)]">
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">Interests</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-ink)]">Backend &amp; System Design</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">AI Focus</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-ink)]">LLM APIs, Evals &amp; MCP</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-[var(--text-muted)]">Education</p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text-ink)]">B.Tech CS, Class of 2026</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="relative py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="max-w-xl mb-10">
            <p className="text-sm font-medium text-[var(--accent-main)] mb-2">Technical Skills</p>
            <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.12]">
              Tools and technologies I build with
            </h2>
            <p className="mt-3 text-[15.5px] leading-relaxed text-[var(--text-secondary)]">
              Organized across the stack. Select any category to filter the projects where those skills are applied.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard className="glass-card h-full rounded-[28px] p-6 sm:p-8 transition-transform duration-300 hover:-translate-y-0.5">
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-xl text-[var(--text-ink)] tracking-tight">
                      <span className="font-mono text-sm font-medium text-[var(--accent-main)] mr-2 tabular">
                        0{idx + 1}.
                      </span>
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)]">{group.subtitle}</p>

                    <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3 pt-5 border-t border-[var(--border-hairline)]">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-ink)] transition-colors"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={() => onSelectSkillProjects(group.relatedProjectIds)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-main)] hover:underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      See matching projects
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="relative py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-[var(--accent-main)] mb-2">Experience &amp; Education</p>
              <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(1.85rem,3vw,2.4rem)] leading-[1.12]">
                Hands-on background
              </h2>
            </div>

            <button
              type="button"
              onClick={onPreviewResume}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-ink)] hover:text-[var(--accent-main)] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <FileText className="w-4 h-4 text-[var(--accent-main)]" aria-hidden="true" />
              Open Resume Studio
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-8"
            >
              <SpotlightCard className="glass-card h-full rounded-[30px] p-6 sm:p-9">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[var(--border-hairline)]">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text-ink)] tracking-tight">
                      {PROFILE.experience.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[var(--accent-main)]">{PROFILE.experience.company}</p>
                  </div>
                  <p className="text-xs sm:text-sm font-mono text-[var(--text-muted)] tabular whitespace-nowrap">
                    {PROFILE.experience.period}
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {PROFILE.experience.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <span
                        className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-main)] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-4"
            >
              <SpotlightCard className="glass-card h-full rounded-[30px] p-6 sm:p-9 justify-between">
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-[var(--accent-soft)] flex items-center justify-center text-[var(--accent-main)] mb-5">
                    <GraduationCap className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-mono text-[var(--text-muted)] tabular">{PROFILE.education.graduation}</p>
                  <h3 className="mt-2 font-display font-bold text-xl text-[var(--text-ink)] leading-snug">
                    {PROFILE.education.degree}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {PROFILE.education.focus}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-[var(--border-hairline)] text-xs font-medium text-[var(--text-muted)]">
                  Open to full-stack &amp; AI engineering opportunities
                </p>
              </SpotlightCard>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

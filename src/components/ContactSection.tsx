import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticWrap } from './MotionPrimitives';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Opportunity / Collaboration inquiry from ${name.trim() || 'Portfolio Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${name.trim() || 'Sent from Mohd Zaid portfolio'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="relative pt-16 pb-28 lg:pt-20 lg:pb-32">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="glass-card rounded-[34px] p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-sm font-medium text-[var(--accent-main)] mb-2">Contact</p>
            <h2 className="font-display font-bold text-[var(--text-ink)] tracking-[-0.03em] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.1]">
              Have an interesting problem to solve? Let&apos;s build something.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] max-w-[48ch]">
              I&apos;m open to full-stack engineering roles, AI product work, and thoughtful collaborations. Reach out
              directly by email or connect on GitHub and LinkedIn.
            </p>

            <div className="mt-8 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[var(--text-ink)] hover:text-[var(--accent-main)] transition-colors truncate"
              >
                <Mail className="w-4 h-4 text-[var(--accent-main)] shrink-0" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold text-[var(--text-ink)] glass-strong hover:border-[var(--accent-main)] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[var(--accent-main)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-ink)] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-ink)] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
                <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 p-6 sm:p-8 space-y-4"
          >
            <div>
              <h3 className="font-display font-bold text-lg text-[var(--text-ink)]">Send a quick message</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Opens your default email client pre-addressed to {PROFILE.email}.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-main)]/20 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Full-Stack Role / Project"
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-main)]/20 transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-medium text-[var(--text-secondary)] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a bit about the role, team, or problem you are working on..."
                className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-ink)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-main)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-main)]/20 transition-colors resize-y"
              />
            </div>

            <MagneticWrap strength={0.14}>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-xl transition-colors duration-150 cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                Compose Email
              </button>
            </MagneticWrap>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

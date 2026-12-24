import { useEffect, useState } from 'react';
import { FileText, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenResumeStudio: () => void;
}

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Play Lab', href: '#playground' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResumeStudio }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3">
      <div
        className={`max-w-6xl mx-auto px-5 sm:px-6 h-14 flex items-center justify-between gap-8 rounded-full transition-all duration-300 ${
          scrolled
            ? 'glass-strong shadow-[0_14px_38px_-14px_rgba(0,0,0,0.28)]'
            : 'glass-card'
        }`}
      >
        {/* Zone 1: Brand wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[var(--text-ink)] hover:text-[var(--accent-main)] transition-colors whitespace-nowrap shrink-0"
        >
          {PROFILE.name}
        </a>

        {/* Zone 2: 5 clean links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-ink)] transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
              <span className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-[var(--accent-main)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenResumeStudio}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-full transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            Resume
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full text-[var(--text-ink)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden mt-2 max-w-6xl mx-auto rounded-3xl glass-strong px-5 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[var(--text-ink)] border-b border-[var(--border-hairline)] last:border-b-0 hover:text-[var(--accent-main)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResumeStudio();
              }}
              className="mt-4 inline-flex items-center justify-center gap-2 w-full px-4 py-3 text-sm font-semibold text-white bg-[var(--accent-main)] hover:bg-[var(--accent-hover)] rounded-full transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              Open Resume Studio
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

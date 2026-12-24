import { useEffect, useState } from 'react';
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { Download, FileText } from 'lucide-react';
import FluidBackdrop from './components/FluidBackdrop';
import CursorAura from './components/CursorAura';
import GuidedTourRail from './components/GuidedTourRail';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProjectsSection from './components/ProjectsSection';
import RouterGame from './components/RouterGame';
import AboutSkillsExperience from './components/AboutSkillsExperience';
import ContactSection from './components/ContactSection';
import ProjectModal from './components/ProjectModal';
import ResumePreviewModal from './components/ResumePreviewModal';
import CommandPalette from './components/CommandPalette';
import DevTerminalModal from './components/DevTerminalModal';
import ThemeDock from './components/ThemeDock';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { PROFILE, type Project } from './data/portfolio';
import { downloadAtsResumePdf } from './utils/generateResumePdf';

function PortfolioShell() {
  const { accent } = useTheme();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [resumeStudioOpen, setResumeStudioOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [highlightedProjectIds, setHighlightedProjectIds] = useState<Project['id'][] | null>(null);
  const [toastText, setToastText] = useState<string | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  const showToast = (msg: string) => {
    setToastText(msg);
    window.setTimeout(() => setToastText(null), 2600);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleQuickDownload = () => {
    downloadAtsResumePdf({ themeId: accent, layout: 'modern' });
    showToast(`Downloaded Mohd_Zaid_Resume_${accent}.pdf`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied ${PROFILE.email}`);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSelectSkillProjects = (projectIds: Project['id'][]) => {
    setHighlightedProjectIds(projectIds);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleStartTour = () => {
    setTourActive(true);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen text-[var(--text-ink)] flex flex-col">
      {/* Fluid curvy SVG + frosted mesh atmospheric backdrop */}
      <FluidBackdrop />
      <CursorAura />

      {/* Scroll progress accent hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-[var(--accent-main)] origin-left z-50 pointer-events-none"
      />

      {/* Right-side scrollspy chapter rail + active Guided Tour HUD */}
      <GuidedTourRail tourActive={tourActive} onStopTour={() => setTourActive(false)} />

      <div className="relative z-10 flex flex-col flex-1">
        <Navbar onOpenResumeStudio={() => setResumeStudioOpen(true)} />

        <main className="flex-1">
          <HeroSection
            onOpenResumeStudio={() => setResumeStudioOpen(true)}
            onStartTour={handleStartTour}
            onOpenTerminal={() => setTerminalOpen(true)}
          />
          <ProjectsSection
            onOpenProject={setSelectedProject}
            highlightedProjectIds={highlightedProjectIds}
            onClearHighlight={() => setHighlightedProjectIds(null)}
          />
          <RouterGame />
          <AboutSkillsExperience
            onSelectSkillProjects={handleSelectSkillProjects}
            onPreviewResume={() => setResumeStudioOpen(true)}
          />
          <ContactSection />
        </main>

        <footer className="relative pb-24 sm:pb-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto glass-card rounded-full px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
            <p>
              © {new Date().getFullYear()} {PROFILE.name} · Full-Stack Developer &amp; AI Engineer
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setResumeStudioOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-ink)] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                Resume Studio
              </button>
              <button
                type="button"
                onClick={handleQuickDownload}
                className="inline-flex items-center gap-1.5 hover:text-[var(--text-ink)] transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                Quick PDF
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-ink)] transition-colors"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-ink)] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      {/* Floating Developer Theme, Tour, Shell & Tools Dock */}
      <ThemeDock
        onOpenCommand={() => setCommandOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onToggleTour={() => (tourActive ? setTourActive(false) : handleStartTour())}
        tourActive={tourActive}
      />

      {/* Interactive Overlays */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <ResumePreviewModal
        open={resumeStudioOpen}
        onClose={() => setResumeStudioOpen(false)}
        onDownloaded={(label) => showToast(`Downloaded ${label} Resume PDF`)}
      />
      <DevTerminalModal
        open={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        onOpenResumeStudio={() => setResumeStudioOpen(true)}
      />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenProject={setSelectedProject}
        onDownloadResume={handleQuickDownload}
        onPreviewResume={() => setResumeStudioOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-50 glass-strong rounded-full text-[var(--text-ink)] text-xs font-medium px-4 py-2.5"
        >
          {toastText}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <PortfolioShell />
      </MotionConfig>
    </ThemeProvider>
  );
}

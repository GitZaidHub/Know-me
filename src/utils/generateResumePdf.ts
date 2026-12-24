import { jsPDF } from 'jspdf';
import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio';

export type ResumeThemeId = 'cobalt' | 'graphite' | 'emerald' | 'tangerine' | 'violet';
export type ResumeLayoutId = 'modern' | 'ats-classic';

export interface ResumeThemeOption {
  id: ResumeThemeId;
  label: string;
  accent: string;
  tint: string;
}

export const RESUME_THEMES: ResumeThemeOption[] = [
  { id: 'cobalt', label: 'Electric Cobalt', accent: '#1D4ED8', tint: '#EFF6FF' },
  { id: 'graphite', label: 'Modern Graphite', accent: '#0F172A', tint: '#F1F5F9' },
  { id: 'emerald', label: 'Signal Emerald', accent: '#047857', tint: '#ECFDF5' },
  { id: 'tangerine', label: 'Builder Orange', accent: '#C2410C', tint: '#FFF7ED' },
  { id: 'violet', label: 'AI Violet', accent: '#6D28D9', tint: '#F5F3FF' },
];

export interface ResumeDownloadOptions {
  themeId?: ResumeThemeId;
  layout?: ResumeLayoutId;
}

/**
 * Generates a crisp, single-page, ATS-friendly vector PDF resume
 * honoring the user's selected theme accent and layout style.
 */
export function downloadAtsResumePdf(options: ResumeDownloadOptions = {}): void {
  const theme = RESUME_THEMES.find((t) => t.id === options.themeId) ?? RESUME_THEMES[0];
  const layout = options.layout ?? 'modern';

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'letter',
  });

  const pageWidth = 612;
  const marginX = 46;
  const contentWidth = pageWidth - marginX * 2;
  let y = layout === 'modern' ? 46 : 44;

  const ink = '#0F172A';
  const secondary = '#334155';
  const muted = '#475569';
  const accent = theme.accent;
  const rule = '#CBD5E1';

  // Subtle top accent bar in Modern layout (vector rect, fully ATS-safe)
  if (layout === 'modern') {
    doc.setFillColor(accent);
    doc.rect(0, 0, pageWidth, 6, 'F');
  }

  const drawRule = (spacingTop = 4, spacingBottom = 10, color = rule) => {
    y += spacingTop;
    doc.setDrawColor(color);
    doc.setLineWidth(layout === 'modern' ? 0.85 : 0.65);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += spacingBottom;
  };

  const drawSectionHeading = (title: string) => {
    y += 8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(layout === 'modern' ? accent : ink);
    doc.text(title.toUpperCase(), marginX, y);
    drawRule(4, 12, layout === 'modern' ? rule : '#94A3B8');
  };

  const drawWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    fontSize: number,
    lineHeight: number,
    color = secondary
  ) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(text, maxWidth) as string[];
    doc.text(lines, x, y);
    y += lines.length * lineHeight;
  };

  const drawBullet = (text: string, fontSize = 8.9, lineHeight = 12) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(layout === 'modern' ? accent : ink);
    doc.text('•', marginX + 4, y);
    doc.setTextColor(secondary);
    const lines = doc.splitTextToSize(text, contentWidth - 15) as string[];
    doc.text(lines, marginX + 14, y);
    y += lines.length * lineHeight + 1.5;
  };

  const drawLink = (label: string, url: string, x: number, baselineY: number, fontSize = 8.5) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(accent);
    doc.text(label, x, baselineY);
    const w = doc.getTextWidth(label);
    doc.link(x, baselineY - fontSize + 1, w, fontSize + 2, { url });
    return w;
  };

  // --- HEADER ---
  if (layout === 'ats-classic') {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(ink);
    doc.text(PROFILE.name, pageWidth / 2, y, { align: 'center' });
    y += 14;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(secondary);
    doc.text('Full-Stack Developer  |  AI Engineer', pageWidth / 2, y, { align: 'center' });
    y += 14;
    const totalW =
      doc.getTextWidth(PROFILE.email) +
      doc.getTextWidth('  |  github.com/GitZaidHub  |  linkedin.com/in/mohd-zaid-9121ab268') -
      10;
    let cx = Math.max(marginX, (pageWidth - totalW) / 2);
    cx += drawLink(PROFILE.email, `mailto:${PROFILE.email}`, cx, y, 8.2);
    doc.setTextColor(muted);
    doc.text('  |  ', cx, y);
    cx += doc.getTextWidth('  |  ');
    cx += drawLink('github.com/GitZaidHub', PROFILE.github, cx, y, 8.2);
    doc.setTextColor(muted);
    doc.text('  |  ', cx, y);
    cx += doc.getTextWidth('  |  ');
    drawLink('linkedin.com/in/mohd-zaid-9121ab268', PROFILE.linkedin, cx, y, 8.2);
    drawRule(8, 8);
  } else {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(ink);
    doc.text(PROFILE.name, marginX, y);
    y += 15;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(secondary);
    doc.text('Full-Stack Developer  |  AI Engineer', marginX, y);
    y += 15;
    let cx = marginX;
    cx += drawLink(PROFILE.email, `mailto:${PROFILE.email}`, cx, y);
    doc.setTextColor(muted);
    doc.setFontSize(8.5);
    doc.text('  |  ', cx, y);
    cx += doc.getTextWidth('  |  ');
    cx += drawLink('github.com/GitZaidHub', PROFILE.github, cx, y);
    doc.setTextColor(muted);
    doc.text('  |  ', cx, y);
    cx += doc.getTextWidth('  |  ');
    drawLink('linkedin.com/in/mohd-zaid-9121ab268', PROFILE.linkedin, cx, y);
    drawRule(8, 8, accent);
  }

  // --- SUMMARY ---
  drawSectionHeading('Summary');
  drawWrappedText(
    'B.Tech Computer Science graduate (2026) with hands-on internship experience building reusable React.js interfaces and REST-integrated web applications. Focused on full-stack development, backend systems, and applied AI integrations using Node.js, PostgreSQL, MongoDB, Gemini API, and MCP.',
    marginX,
    contentWidth,
    9,
    12.5
  );

  // --- TECHNICAL SKILLS ---
  drawSectionHeading('Technical Skills');
  SKILL_GROUPS.forEach((group) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.9);
    doc.setTextColor(ink);
    const label = `${group.title}: `;
    doc.text(label, marginX, y);
    const labelWidth = doc.getTextWidth(label);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(secondary);
    doc.text(group.skills.join(', '), marginX + labelWidth, y);
    y += 13;
  });

  // --- EXPERIENCE ---
  drawSectionHeading('Experience');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(ink);
  doc.text(`${PROFILE.experience.role} — ${PROFILE.experience.company}`, marginX, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(muted);
  doc.text(PROFILE.experience.period, pageWidth - marginX - doc.getTextWidth(PROFILE.experience.period), y);
  y += 14;
  PROFILE.experience.bullets.forEach((b) => drawBullet(b));

  // --- FEATURED PROJECTS ---
  drawSectionHeading('Featured Projects');

  const pdfBullets: Record<(typeof PROJECTS)[number]['id'], string[]> = {
    'twiggy-genie': [
      'Built an AI-powered conversational food discovery and ordering assistant with MCP server integration for restaurant and menu search.',
      'Implemented user authentication, personalized food preferences, and order management / commerce APIs backed by PostgreSQL and Drizzle ORM.',
      'Created an evaluation framework to test and verify AI intent accuracy across user queries.',
    ],
    'llm-fallback-gateway': [
      'Designed a multi-provider LLM routing gateway with automatic provider fallback when an upstream API fails.',
      'Implemented error handling and retry mechanisms for transient failures; distributed rate limiting and persistent usage analytics are planned.',
    ],
    'mockmate-ai': [
      'Built a full-stack mock interview platform using Next.js, Node.js, MongoDB, and the Gemini API to generate role- and skill-based questions.',
      'Implemented interactive interview sessions that store candidate responses and return AI-powered ratings, feedback, and improvement suggestions.',
    ],
  };

  PROJECTS.forEach((project, idx) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(ink);
    doc.text(project.title, marginX, y);
    const titleW = doc.getTextWidth(project.title);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(muted);
    doc.text(`  —  ${project.subtitle}`, marginX + titleW, y);

    const linksRight: { label: string; url: string }[] = [];
    if (project.liveUrl) linksRight.push({ label: 'Live Demo', url: project.liveUrl });
    linksRight.push({ label: 'GitHub', url: project.githubUrl });

    let rx = pageWidth - marginX;
    for (let i = linksRight.length - 1; i >= 0; i--) {
      const item = linksRight[i];
      doc.setFontSize(8.2);
      rx -= doc.getTextWidth(item.label);
      drawLink(item.label, item.url, rx, y, 8.2);
      if (i > 0) {
        doc.setTextColor(muted);
        rx -= doc.getTextWidth(' | ');
        doc.text(' | ', rx, y);
      }
    }

    y += 11.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(muted);
    doc.text(`Stack: ${project.tech.join(', ')}`, marginX, y);
    y += 12;

    pdfBullets[project.id].forEach((b) => drawBullet(b, 8.6, 11.5));
    if (idx < PROJECTS.length - 1) y += 5;
  });

  // --- EDUCATION ---
  drawSectionHeading('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(ink);
  doc.text(PROFILE.education.degree, marginX, y);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(muted);
  doc.text(PROFILE.education.graduation, pageWidth - marginX - doc.getTextWidth(PROFILE.education.graduation), y);
  y += 13;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(secondary);
  doc.text(PROFILE.education.focus, marginX, y);

  if (typeof window !== 'undefined' && window.location.origin) {
    y = 758;
    doc.setDrawColor(rule);
    doc.setLineWidth(0.5);
    doc.line(marginX, y - 10, pageWidth - marginX, y - 10);
    doc.setFontSize(7.8);
    doc.setTextColor(muted);
    const prefix = 'Interactive portfolio: ';
    doc.text(prefix, marginX, y);
    drawLink(window.location.origin, window.location.origin, marginX + doc.getTextWidth(prefix), y, 7.8);
  }

  doc.save(`Mohd_Zaid_Resume_${theme.id}.pdf`);
}

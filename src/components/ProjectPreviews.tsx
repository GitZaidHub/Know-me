import { useState } from 'react';
import { Check, MessageSquare, Search, Server, Sparkles } from 'lucide-react';
import type { Project } from '../data/portfolio';

export function ProjectVisual({ project, compact = false }: { project: Project; compact?: boolean }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (project.id === 'llm-fallback-gateway') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[#F1F5F9] dark:bg-slate-900 ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        {project.image && !imgFailed ? (
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 curved-wash">
            <Server className="w-10 h-10 text-[var(--accent-main)] mb-3" />
            <p className="font-display font-semibold text-[var(--text-ink)]">Multi-Provider LLM Routing</p>
            <p className="text-xs text-[var(--text-muted)] mt-1">Primary → Retry → Fallback Provider</p>
          </div>
        )}
      </div>
    );
  }

  if (project.id === 'twiggy-genie') {
    return (
      <div
        className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5 flex flex-col curved-wash ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
        }`}
      >
        <div className="flex-1 rounded-lg bg-white border border-slate-200 shadow-lg overflow-hidden flex flex-col text-slate-900">
          <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-slate-600 truncate">twiggy-genie-619z.onrender.com</span>
            <span className="text-[10px] font-semibold whitespace-nowrap" style={{ color: 'var(--accent-main)' }}>
              MCP Integrated
            </span>
          </div>

          <div className="flex-1 grid grid-cols-12 min-h-0">
            <div className="col-span-5 border-r border-slate-200 p-3 flex flex-col justify-between bg-slate-50/80">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-900">
                  <MessageSquare className="w-3.5 h-3.5" style={{ color: 'var(--accent-main)' }} />
                  <span>Food Assistant</span>
                </div>
                <div className="rounded-md bg-slate-900 text-white px-2.5 py-2 text-[10.5px] leading-snug">
                  “Suggest a vegetarian protein bowl under 30 mins”
                </div>
                <div className="rounded-md bg-white border border-slate-200 text-slate-700 px-2.5 py-2 text-[10.5px] leading-snug">
                  Matched via <span className="font-mono font-medium" style={{ color: 'var(--accent-main)' }}>search_menu</span>.
                </div>
              </div>
              <p className="text-[10px] font-mono text-slate-500 truncate pt-2">eval · intent accuracy</p>
            </div>

            <div className="col-span-7 p-3 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-1.5 text-[10.5px] text-slate-500">
                    <Search className="w-3 h-3" />
                    <span>Menu Results</span>
                  </div>
                  <span className="text-[10px] text-slate-500">PostgreSQL</span>
                </div>

                <div className="space-y-2">
                  <div className="p-2.5 rounded-md border border-slate-200 bg-white">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-900 truncate">Roasted Paneer Quinoa Bowl</span>
                      <span className="font-mono text-[10px] font-semibold shrink-0" style={{ color: 'var(--accent-main)' }}>
                        Add
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">Vegetarian · Personalized match</p>
                  </div>

                  <div className="p-2.5 rounded-md border border-slate-200 bg-white">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-900 truncate">Spiced Chickpea Harvest Wrap</span>
                      <span className="font-mono text-[10px] font-semibold shrink-0" style={{ color: 'var(--accent-main)' }}>
                        Add
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-0.5">Quick order · Saved restaurant</p>
                  </div>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-500">
                <span>React · TypeScript · Drizzle</span>
                <span className="font-medium text-slate-900">Order APIs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-4 sm:p-5 flex flex-col curved-wash ${
        compact ? 'aspect-[16/9]' : 'aspect-[16/10]'
      }`}
    >
      <div className="flex-1 rounded-lg bg-white border border-slate-200 shadow-lg overflow-hidden flex flex-col text-slate-900">
        <div className="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-slate-600 truncate">github.com/GitZaidHub/MockMate</span>
          <span className="text-[10px] font-semibold whitespace-nowrap" style={{ color: 'var(--accent-main)' }}>
            Gemini API
          </span>
        </div>

        <div className="flex-1 p-3.5 grid grid-cols-12 gap-3 min-h-0">
          <div className="col-span-7 flex flex-col justify-between gap-2">
            <div>
              <p className="text-[10px] font-medium text-slate-500">Backend Engineer · Node.js &amp; MongoDB</p>
              <p className="mt-1 text-[11.5px] font-semibold text-slate-900 leading-snug">
                How do you structure REST API error handling and database validation cleanly?
              </p>
              <div className="mt-2.5 p-2.5 rounded-md bg-slate-50 border border-slate-200 text-[10px] text-slate-600 leading-relaxed">
                Centralize Express error middleware, validate payloads before queries, and map status codes consistently.
              </div>
            </div>
            <p className="text-[10px] font-mono text-slate-500">Saved to MongoDB session store</p>
          </div>

          <div className="col-span-5 rounded-md bg-[#0B1120] text-white p-3 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-sky-300">
                <Sparkles className="w-3 h-3" />
                <span>AI Answer Review</span>
              </div>
              <div className="mt-2.5 space-y-2 text-[10px] text-slate-300">
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Clear validation &amp; middleware split</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Check className="w-3 h-3 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Structured rating &amp; next steps</span>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-400">
              Next.js · Node.js · MongoDB
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

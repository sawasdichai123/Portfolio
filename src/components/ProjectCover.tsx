import type { ProjectSummary, TerminalLine } from '../types';

export interface ProjectCoverProps {
  project: ProjectSummary;
}

function renderTerminalLine(line: TerminalLine, index: number) {
  if (line.type === 'prompt') {
    return (
      <div key={index} className="flex items-start gap-2 text-paper/95">
        <span className="text-vermilion select-none font-semibold">$</span>
        <span className="break-all">{line.text}</span>
      </div>
    );
  }

  if (line.type === 'ok') {
    return (
      <div key={index} className="flex items-center justify-between gap-3 text-paper/85">
        <div className="flex items-start gap-2 min-w-0">
          <span className="text-emerald-400 select-none shrink-0">✔</span>
          <span className="truncate">{line.text}</span>
        </div>
        {line.badge && (
          <span className="shrink-0 px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded-sm bg-pass/25 text-emerald-300 border border-emerald-500/35">
            {line.badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div key={index} className="flex items-center justify-between gap-3 text-paper/90">
      <div className="flex items-center gap-2 min-w-0">
        {line.label && (
          <span className="shrink-0 px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded-sm bg-amber-400/15 text-amber-300 border border-amber-400/30">
            {line.label}
          </span>
        )}
        <span className="truncate text-sky-300">{line.text}</span>
      </div>
      {line.badge && (
        <span className="shrink-0 px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded-sm bg-pass/25 text-emerald-300 border border-emerald-500/35">
          {line.badge}
        </span>
      )}
    </div>
  );
}

export function ProjectCover({ project }: ProjectCoverProps) {
  if (project.coverType === 'mobile') {
    const images = (project.coverImages ?? []).slice(0, 3);

    return (
      <div className="relative h-64 sm:h-72 w-full bg-stone-subtle swiss-grid-bg border-b border-rule overflow-hidden flex items-end justify-center px-6 pt-8">
        <div className="flex items-end justify-center gap-3 sm:gap-4 w-full max-w-md">
          {images.map((image, idx) => {
            const isCenter = images.length === 3 ? idx === 1 : idx === 0;
            return (
              <div
                key={image.src}
                className={`relative rounded-t-[1.15rem] bg-ink p-1.5 pb-0 shadow-[0_14px_30px_-12px_rgba(20,20,19,0.38)] border border-ink/80 transition-transform duration-500 ease-out ${
                  isCenter
                    ? 'w-[36%] z-10 translate-y-1 group-hover:-translate-y-1.5'
                    : 'w-[30%] opacity-95 translate-y-5 group-hover:translate-y-2.5'
                }`}
              >
                <div className="mx-auto mb-1.5 h-1 w-7 rounded-full bg-paper/20" />
                <div className="overflow-hidden rounded-t-[0.75rem] bg-surface aspect-[9/17]">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (project.coverType === 'web') {
    const image = project.coverImages?.[0];

    return (
      <div className="relative h-64 sm:h-72 w-full bg-stone-subtle swiss-grid-bg border-b border-rule overflow-hidden p-5 sm:p-6 flex items-end justify-center">
        <div className="w-full h-full bg-surface border border-rule-strong rounded-t-md shadow-[0_12px_28px_-14px_rgba(20,20,19,0.25)] overflow-hidden flex flex-col">
          {/* Browser chrome */}
          <div className="h-7 px-3 bg-paper border-b border-rule flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2 h-2 rounded-full bg-rule-strong" />
              <span className="w-2 h-2 rounded-full bg-rule-strong" />
              <span className="w-2 h-2 rounded-full bg-rule-strong" />
            </div>
            <div className="px-2.5 py-0.5 rounded-sm bg-stone-subtle border border-rule font-mono text-[10px] text-ink-muted truncate max-w-[65%]">
              {project.id}.app
            </div>
            <div className="w-8" aria-hidden="true" />
          </div>

          <div className="relative flex-1 overflow-hidden bg-surface">
            {image && (
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            )}
          </div>
        </div>
      </div>
    );
  }

  // CLI cover
  const lines = project.terminalLines ?? [];

  return (
    <div className="relative h-64 sm:h-72 w-full bg-stone-subtle swiss-grid-bg border-b border-rule overflow-hidden p-5 sm:p-6 flex items-center justify-center">
      <div className="w-full h-full bg-terminal-bg rounded-md border border-ink/80 shadow-[0_16px_32px_-16px_rgba(20,20,19,0.45)] overflow-hidden flex flex-col transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
        {/* Terminal chrome */}
        <div className="h-8 px-3.5 border-b border-paper/10 flex items-center justify-between shrink-0 bg-ink/40">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]/90" />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/45">
            {project.id} — zsh
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
            PASS
          </span>
        </div>

        <div className="flex-1 p-4 font-mono text-[11px] sm:text-xs leading-relaxed space-y-2.5 overflow-hidden">
          {lines.map((line, index) => renderTerminalLine(line, index))}
        </div>
      </div>
    </div>
  );
}

import { ArrowUp, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-rule bg-paper">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <p className="font-mono text-xs text-ink-muted">
          © 2026 Sawasdichai Amornpradubkool. All Rights Reserved.
        </p>

        <div className="flex items-center gap-6">
          <a
            href="https://github.com/sawasdichai123"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:text-vermilion transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </a>

          <span aria-hidden="true" className="h-3.5 w-px bg-rule-strong" />

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.14em] text-ink-secondary hover:text-vermilion transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </footer>
  );
}

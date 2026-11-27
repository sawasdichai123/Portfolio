import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Github, Maximize2 } from 'lucide-react';
import { cryptoProject } from '../data/projectDetails';
import type { LightboxPayload } from '../types';

interface CryptoProjectPageProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function CryptoProjectPage({ onOpenLightbox }: CryptoProjectPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${cryptoProject.title} — Sawasdichai Amornpradubkool`;
  }, []);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <article className="mx-auto max-w-5xl px-6 pb-24 pt-24 sm:px-8 md:pt-28">
        {/* Top Back Navigation */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <Link
            to="/#project"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-vermilion"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </nav>

        {/* Editorial Header */}
        <header className="pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion">
            Selected Project &mdash; Web Application
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-ink md:text-6xl">
            {cryptoProject.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary md:text-lg">
            {cryptoProject.subtitle}
          </p>

          {/* Tech Tags */}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
            {cryptoProject.tags.map((tag) => (
              <li
                key={tag}
                className="border border-rule bg-surface px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={cryptoProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:bg-vermilion"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          </div>
        </header>

        {/* Project Screenshots 2-Column Showcase Grid */}
        <section aria-labelledby="crypto-gallery-heading" className="border-t border-rule pt-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                01 / Interface Showcase
              </span>
              <h2
                id="crypto-gallery-heading"
                className="mt-2 font-serif text-3xl leading-tight text-ink"
              >
                Project Screenshots
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {cryptoProject.screenshots.length} Views &middot; Click to Inspect
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {cryptoProject.screenshots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    images: cryptoProject.screenshots,
                    startIndex: index,
                  })
                }
                className="group flex flex-col overflow-hidden border border-rule bg-surface text-left transition-colors hover:border-rule-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              >
                <div className="flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-stone-subtle p-3">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-start justify-between gap-3 border-t border-rule px-4 py-3.5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[11px] text-ink-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm leading-snug text-ink-secondary transition-colors group-hover:text-ink">
                      {shot.caption}
                    </span>
                  </div>
                  <Maximize2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted transition-colors group-hover:text-vermilion"
                    aria-hidden="true"
                  />
                </div>
              </button>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}

export default CryptoProjectPage;

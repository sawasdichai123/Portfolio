import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Github, Maximize2 } from 'lucide-react';
import { sundaeProject } from '../data/projectDetails';
import type { LightboxPayload } from '../types';

interface SundaeProjectPageProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function SundaeProjectPage({ onOpenLightbox }: SundaeProjectPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${sundaeProject.title} — Sawasdichai Amornpradubkool`;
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
            Selected Project &mdash; Web Platform
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-ink md:text-6xl">
            {sundaeProject.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary md:text-lg">
            {sundaeProject.subtitle}
          </p>

          {/* Tech Tags */}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
            {sundaeProject.tags.map((tag) => (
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
              href={sundaeProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:bg-vermilion"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          </div>
        </header>

        {/* Overview Section */}
        <section aria-labelledby="sundae-overview-heading" className="border-t border-rule py-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                01 / Overview
              </span>
              <h2
                id="sundae-overview-heading"
                className="mt-2 font-serif text-3xl leading-tight text-ink"
              >
                Project Scope
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-ink-secondary md:text-lg">
                {sundaeProject.overview}
              </p>
            </div>
          </div>
        </section>

        {/* My Contributions (Numbered 01-06 Editorial Grid) + Team Attribution */}
        <section
          aria-labelledby="sundae-contributions-heading"
          className="border-t border-rule py-12"
        >
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              02 / Engineering Role
            </span>
            <h2
              id="sundae-contributions-heading"
              className="mt-2 font-serif text-3xl leading-tight text-ink"
            >
              My Contributions
            </h2>
          </div>

          <ol className="grid grid-cols-1 gap-px border border-rule bg-rule md:grid-cols-2">
            {sundaeProject.contributions.map((item, index) => (
              <li key={item.title} className="bg-surface p-6 md:p-8">
                <span className="font-mono text-xs tracking-[0.14em] text-vermilion">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-serif text-2xl leading-snug text-ink">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">{item.detail}</p>
              </li>
            ))}
          </ol>

          {/* Team Attribution Callout Box */}
          <aside
            aria-label="Team Attribution"
            className="mt-8 border border-rule border-l-2 border-l-vermilion bg-stone-subtle/70 px-6 py-5"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion">
              Team Attribution
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {sundaeProject.attribution}
            </p>
          </aside>
        </section>

        {/* Project Screenshots Grid */}
        <section aria-labelledby="sundae-gallery-heading" className="border-t border-rule pt-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                03 / Visual Archive
              </span>
              <h2
                id="sundae-gallery-heading"
                className="mt-2 font-serif text-3xl leading-tight text-ink"
              >
                Project Screenshots
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              {sundaeProject.screenshots.length} Frames &middot; Click to Inspect
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {sundaeProject.screenshots.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    images: sundaeProject.screenshots,
                    startIndex: index,
                  })
                }
                className="group flex flex-col overflow-hidden border border-rule bg-surface text-left transition-colors hover:border-rule-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-stone-subtle">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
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

export default SundaeProjectPage;

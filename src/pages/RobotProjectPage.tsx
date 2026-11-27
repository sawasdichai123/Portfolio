import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, ExternalLink, Github } from 'lucide-react';
import { robotProject } from '../data/projectDetails';
import type { LightboxPayload } from '../types';

interface RobotProjectPageProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function RobotProjectPage(_props: RobotProjectPageProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = `${robotProject.title} ${robotProject.highlight} — Sawasdichai Amornpradubkool`;
  }, []);

  return (
    <main className="min-h-screen bg-paper text-ink">
      <article className="mx-auto max-w-5xl px-6 pb-24 pt-24 sm:px-8 md:pt-28">
        {/* Top Back Navigation */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <Link
            to="/#experience"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-vermilion"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>
        </nav>

        {/* Editorial Header */}
        <header className="pb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion">
            Research Case Study &mdash; Robotics &amp; Vision-Language Agents
          </p>

          <h1 className="mt-4 font-serif text-4xl leading-[1.06] tracking-tight text-ink md:text-6xl">
            {robotProject.title}{' '}
            <span className="italic text-vermilion">{robotProject.highlight}</span>
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary md:text-lg">
            {robotProject.subtitle}
          </p>

          <p className="mt-6 border-l-2 border-vermilion pl-4 font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">
            {robotProject.meta}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={robotProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-paper transition-colors hover:bg-vermilion"
            >
              <span>Live Research Overview</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <a
              href={robotProject.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-rule-strong bg-surface px-5 py-3 font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:border-ink"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Repository</span>
            </a>
          </div>
        </header>

        {/* 4-Column Swiss KPI Stat Strip */}
        <section aria-label="Key Metrics" className="border-t border-rule py-12">
          <div className="grid grid-cols-2 gap-px border border-rule bg-rule lg:grid-cols-4">
            {robotProject.metrics.map((metric) => (
              <div key={metric.label} className="bg-surface px-6 py-7">
                <div className="font-serif text-4xl leading-none tracking-tight text-ink md:text-5xl">
                  {metric.value}
                </div>
                <div className="mt-3 font-mono text-[11px] uppercase leading-snug tracking-[0.12em] text-ink-muted">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Overview Prose Section */}
        <section aria-labelledby="overview-heading" className="border-t border-rule py-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                01 / Overview
              </span>
              <h2
                id="overview-heading"
                className="mt-2 font-serif text-3xl leading-tight text-ink"
              >
                Research Objective
              </h2>
            </div>

            <div className="md:col-span-8">
              <p className="text-base leading-relaxed text-ink-secondary md:text-lg">
                {robotProject.overview}
              </p>
            </div>
          </div>
        </section>

        {/* Experiment Results Table */}
        <section aria-labelledby="results-heading" className="border-t border-rule py-12">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
                02 / Evaluation
              </span>
              <h2
                id="results-heading"
                className="mt-2 font-serif text-3xl leading-tight text-ink"
              >
                Experiment Results
              </h2>
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              30 Trials per Condition
            </p>
          </div>

          <div className="overflow-x-auto border border-rule bg-surface">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-rule bg-stone-subtle/70">
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Condition
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
                  >
                    Decision Accuracy
                  </th>
                  <th
                    scope="col"
                    className="px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted"
                  >
                    What It Shows
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {robotProject.results.map((row) => {
                  const isPerfect = row.accuracy.trim().startsWith('100%');
                  return (
                    <tr key={row.condition} className="align-top transition-colors hover:bg-paper/60">
                      <td className="px-5 py-4">
                        <div className="font-medium text-ink">{row.condition}</div>
                        {row.sublabel && (
                          <div className="mt-1 font-mono text-xs text-ink-muted">
                            {row.sublabel}
                          </div>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-block border px-2.5 py-1 font-mono text-xs font-medium tracking-tight ${
                            isPerfect
                              ? 'border-pass/25 bg-pass/8 text-pass'
                              : 'border-rule bg-stone-subtle text-ink'
                          }`}
                        >
                          {row.accuracy}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm leading-relaxed text-ink-secondary">
                        {row.takeaway}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-4 font-mono text-xs leading-relaxed text-ink-muted">
            Full experimental methodology, prompt templates, and per-trial logs are documented in
            the{' '}
            <a
              href={robotProject.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-vermilion hover:decoration-vermilion"
            >
              Live Research Overview
            </a>
            .
          </p>
        </section>

        {/* Key Findings (Numbered 01-04 Editorial List) */}
        <section aria-labelledby="findings-heading" className="border-t border-rule py-12">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              03 / Analysis
            </span>
            <h2
              id="findings-heading"
              className="mt-2 font-serif text-3xl leading-tight text-ink"
            >
              Key Findings
            </h2>
          </div>

          <ol className="divide-y divide-rule border-y border-rule">
            {robotProject.findings.map((finding, index) => (
              <li
                key={finding.title}
                className="grid grid-cols-1 gap-4 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-baseline gap-4 md:col-span-5">
                  <span className="font-mono text-xs tracking-[0.14em] text-vermilion">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl leading-snug text-ink">{finding.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary md:col-span-7 md:text-base">
                  {finding.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Physical Hardware Demo Video Section */}
        <section aria-labelledby="demo-heading" className="border-t border-rule py-12">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              04 / Hardware Validation
            </span>
            <h2 id="demo-heading" className="mt-2 font-serif text-3xl leading-tight text-ink">
              Physical Hardware Demo
            </h2>
          </div>

          <figure className="mx-auto max-w-2xl border border-rule bg-surface p-3 sm:p-4">
            <div className="overflow-hidden border border-rule bg-terminal-bg">
              <video
                controls
                preload="metadata"
                playsInline
                poster={robotProject.video.poster}
                className="mx-auto max-h-[480px] w-full object-contain"
              >
                <source src={robotProject.video.src} type="video/mp4" />
                Your browser does not support embedded HTML5 video.
              </video>
            </div>

            <figcaption className="mt-4 flex flex-col justify-between gap-3 border-t border-rule pt-4 sm:flex-row sm:items-center">
              <p className="text-sm leading-relaxed text-ink-secondary">
                {robotProject.video.caption}
              </p>
              <a
                href={robotProject.video.src}
                download
                className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:text-vermilion"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download MP4</span>
              </a>
            </figcaption>
          </figure>
        </section>

        {/* Architecture, System & Tools Tag Grid */}
        <section aria-labelledby="tools-heading" className="border-t border-rule pt-12">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-vermilion">
              05 / Stack
            </span>
            <h2 id="tools-heading" className="mt-2 font-serif text-3xl leading-tight text-ink">
              Architecture, System &amp; Tools
            </h2>
          </div>

          <ul className="grid grid-cols-2 gap-px border border-rule bg-rule sm:grid-cols-3 md:grid-cols-4">
            {robotProject.tools.map((tool, index) => (
              <li
                key={tool}
                className="flex items-center gap-2.5 bg-surface px-4 py-3.5 font-mono text-xs text-ink"
              >
                <span className="text-[10px] text-ink-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="truncate">{tool}</span>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}

export default RobotProjectPage;

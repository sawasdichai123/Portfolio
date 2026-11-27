import type { ReactNode } from 'react';

export interface SectionShellProps {
  id?: string;
  index: string;
  label: string;
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  altBg?: boolean;
}

export function SectionShell({
  id,
  index,
  label,
  title,
  subtitle,
  children,
  altBg = false,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={`border-t border-rule py-16 md:py-24 ${
        altBg ? 'bg-stone-subtle/60' : 'bg-paper'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <header className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <p
              data-swarm="rule"
              className="font-mono text-xs uppercase tracking-[0.18em] text-vermilion"
            >
              {index} / {label.toUpperCase()}
            </p>
            <h2
              data-swarm="type"
              className="mt-3 font-serif text-3xl md:text-4xl text-ink tracking-tight leading-[1.12]"
            >
              {title}
            </h2>
            {subtitle && (
              <div
                data-swarm="box"
                className="mt-4 text-sm text-ink-secondary leading-relaxed max-w-sm"
              >
                {subtitle}
              </div>
            )}
          </header>

          <div className="lg:col-span-8 min-w-0">{children}</div>
        </div>
      </div>
    </section>
  );
}

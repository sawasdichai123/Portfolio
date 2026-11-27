import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { LightboxPayload } from '../types';

export interface LightboxProps {
  payload: LightboxPayload | null;
  onClose: () => void;
}

export function Lightbox({ payload, onClose }: LightboxProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = payload?.images ?? [];
  const total = images.length;
  const hasMultiple = total > 1;

  useEffect(() => {
    if (!payload) return;
    const start = payload.startIndex ?? 0;
    const bounded = Math.max(0, Math.min(start, Math.max(payload.images.length - 1, 0)));
    setCurrentIndex(bounded);
  }, [payload]);

  const handlePrev = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    if (total <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!payload) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        handlePrev();
      } else if (event.key === 'ArrowRight') {
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [payload, onClose, handlePrev, handleNext]);

  if (!payload || total === 0) {
    return null;
  }

  const safeIndex = Math.min(currentIndex, total - 1);
  const activeImage = images[safeIndex];
  const details = payload.details;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeImage.caption || activeImage.alt || 'Image lightbox'}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-ink/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-5xl my-auto flex flex-col gap-4"
      >
        {/* Top bar: counter & close */}
        <div className="flex items-center justify-between text-paper/80">
          <div className="font-mono text-xs uppercase tracking-[0.16em]">
            {hasMultiple ? `${safeIndex + 1} / ${total}` : 'ARCHIVE VIEW'}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-paper/85 hover:text-paper bg-paper/10 hover:bg-paper/18 border border-paper/15 rounded-sm transition-colors cursor-pointer"
          >
            <span>Close</span>
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Main stage */}
        <div
          className={`grid grid-cols-1 ${
            details ? 'lg:grid-cols-12' : ''
          } gap-5 items-stretch`}
        >
          <div
            className={`${
              details ? 'lg:col-span-8' : ''
            } relative bg-terminal-bg border border-paper/12 rounded-sm overflow-hidden flex flex-col`}
          >
            <div className="relative flex items-center justify-center min-h-[16rem] sm:min-h-[24rem] max-h-[70vh] bg-terminal-bg p-3 sm:p-5">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="max-h-[64vh] w-auto max-w-full object-contain select-none"
              />

              {hasMultiple && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-ink/80 hover:bg-vermilion text-paper border border-paper/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 inline-flex items-center justify-center rounded-sm bg-ink/80 hover:bg-vermilion text-paper border border-paper/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" strokeWidth={1.75} />
                  </button>
                </>
              )}
            </div>

            {/* Caption + dots footer */}
            <div className="px-5 py-3.5 bg-paper border-t border-rule flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="text-sm text-ink leading-snug">
                {activeImage.caption || activeImage.alt}
              </p>

              {hasMultiple && (
                <div className="flex items-center gap-1.5 shrink-0" role="tablist" aria-label="Gallery slides">
                  {images.map((img, index) => {
                    const isCurrent = index === safeIndex;
                    return (
                      <button
                        key={`${img.src}-${index}`}
                        type="button"
                        role="tab"
                        aria-selected={isCurrent}
                        aria-label={`View image ${index + 1} of ${total}`}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          isCurrent
                            ? 'w-6 bg-vermilion'
                            : 'w-2 bg-rule-strong hover:bg-ink-muted'
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {details && (
            <aside className="lg:col-span-4 bg-paper border border-rule rounded-sm p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-vermilion">
                  Details
                </p>
                <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
                  {details.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {(details.internalLink || details.externalLink) && (
                <div className="pt-4 border-t border-rule flex flex-col gap-2.5">
                  {details.internalLink && (
                    <Link
                      to={details.internalLink.to}
                      onClick={onClose}
                      className="inline-flex items-center justify-between gap-2 px-4 py-2.5 bg-ink text-paper hover:bg-vermilion font-mono text-xs uppercase tracking-[0.14em] rounded-sm transition-colors"
                    >
                      <span>{details.internalLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </Link>
                  )}

                  {details.externalLink && (
                    <a
                      href={details.externalLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-2 px-4 py-2.5 bg-surface text-ink hover:border-vermilion hover:text-vermilion border border-rule-strong font-mono text-xs uppercase tracking-[0.14em] rounded-sm transition-colors"
                    >
                      <span>{details.externalLink.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </a>
                  )}
                </div>
              )}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

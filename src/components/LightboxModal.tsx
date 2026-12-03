import { useEffect, useRef, useState } from 'react';
import { X, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getArtworkUrl } from '../data/artworks';
import { getLocalizedArtwork } from '../data/artworksEn';
import { UI_COPY } from '../data/uiCopy';

interface LightboxModalProps {
  artworkId: string | null;
  onClose: () => void;
}

export function LightboxModal({ artworkId, onClose }: LightboxModalProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].lightbox;
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const desktopCloseRef = useRef<HTMLButtonElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
  }, [artworkId]);

  useEffect(() => {
    if (!artworkId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (window.innerWidth >= 1024) {
      desktopCloseRef.current?.focus();
    } else {
      mobileCloseRef.current?.focus();
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [artworkId, onClose]);

  if (!artworkId) return null;
  const artwork = getLocalizedArtwork(artworkId, lang);
  if (!artwork) return null;

  const src = getArtworkUrl(artwork, 1600);
  const accessionLabel = artwork.accession
    ? `${copy.accessionPrefix} ${artwork.accession}`
    : copy.catalogueFallback;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-stretch justify-center bg-[#060a12]/94 p-0 backdrop-blur-md sm:items-center sm:p-4 lg:p-6"
    >
      <div className="flex h-[100dvh] w-full flex-col bg-[var(--surface)] shadow-2xl sm:h-auto sm:max-h-[92dvh] sm:max-w-[680px] sm:rounded-lg sm:border sm:border-[var(--border-strong)] lg:grid lg:max-h-[88vh] lg:max-w-[1040px] lg:grid-cols-[1.2fr_1fr] lg:overflow-hidden">
        {/* Mobile & Tablet Fixed Header Bar */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--surface)] px-4 py-3 sm:rounded-t-lg lg:hidden">
          <span className="truncate font-mono text-xs text-[var(--accent-brass)]">
            {accessionLabel}
          </span>
          <button
            ref={mobileCloseRef}
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.closeLabel}</span>
          </button>
        </div>

        {/* Single Smooth Scroll Region on Mobile/Tablet; 2 Grid Columns on Desktop */}
        <div
          ref={scrollBodyRef}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain lg:contents"
        >
          {/* Media Frame */}
          <div className="flex shrink-0 items-center justify-center border-b border-[var(--border-subtle)] bg-[#060a12] px-4 py-4 sm:p-5 lg:h-full lg:border-r lg:border-b-0">
            {!imgFailed && src ? (
              <img
                src={src}
                alt={artwork.title}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="max-h-[42dvh] w-auto max-w-full rounded object-contain sm:max-h-[46dvh] lg:max-h-[78vh]"
              />
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-10 text-center">
                <Landmark className="mb-3 h-8 w-8 text-[var(--accent-brass)]" />
                <p className="font-serif text-xl text-[#f3ede2]">
                  {artwork.title}
                </p>
                <p className="mt-1 text-xs text-[#a0aec4]">{artwork.source}</p>
              </div>
            )}
          </div>

          {/* Curatorial Accession Info */}
          <div className="flex flex-col justify-between gap-5 px-5 pt-5 pb-10 sm:p-6 lg:min-h-0 lg:overflow-y-auto lg:p-7">
            <div>
              <div className="mb-4 hidden items-center justify-between gap-3 lg:flex">
                <span className="font-mono text-xs text-[var(--accent-brass)]">
                  {accessionLabel}
                </span>
                <button
                  ref={desktopCloseRef}
                  type="button"
                  onClick={onClose}
                  aria-label={copy.closeAria}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] px-3 py-1.5 font-mono text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.closeLabel}</span>
                </button>
              </div>

              <p className="font-mono text-xs leading-relaxed text-[var(--accent-sky)]">
                {artwork.meta}
              </p>
              <h3
                id="lightbox-title"
                className="mt-2 font-serif text-xl font-medium leading-snug text-[var(--ink)] sm:text-2xl"
              >
                {artwork.title}
              </h3>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--ink)] sm:text-[0.95rem]">
                {artwork.desc}
              </p>
            </div>

            <dl className="border-t border-[var(--border-subtle)] pt-4">
              <dt className="font-mono text-[11px] text-[var(--accent-sky)]">
                {copy.provenanceHeading}
              </dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                {artwork.source}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

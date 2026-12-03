import { useEffect, useState } from 'react';
import { Maximize2, Landmark } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getArtworkUrl } from '../data/artworks';
import { getLocalizedArtwork } from '../data/artworksEn';
import { UI_COPY } from '../data/uiCopy';

interface MuseumImageProps {
  artworkId: string;
  onInspect: (artworkId: string) => void;
  width?: number;
  aspectClass?: string;
  showCaption?: boolean;
  objectTop?: boolean;
  priority?: boolean;
  className?: string;
  compactCaption?: boolean;
}

export function MuseumImage({
  artworkId,
  onInspect,
  width = 960,
  aspectClass = 'aspect-[16/10]',
  showCaption = true,
  objectTop = false,
  priority = false,
  className = '',
  compactCaption = false,
}: MuseumImageProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].media;
  const artwork = getLocalizedArtwork(artworkId, lang);
  const [failed, setFailed] = useState(false);

  const src = artwork ? getArtworkUrl(artwork, width) : '';

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (!artwork) return null;

  return (
    <button
      type="button"
      onClick={() => onInspect(artworkId)}
      aria-label={`${copy.enlargeAriaPrefix} ${artwork.title}`}
      className={`group relative block w-full overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[#080d18] text-left transition-colors duration-200 hover:border-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-[var(--accent-brass)] ${aspectClass} ${className}`}
    >
      {!failed && src ? (
        artwork.presentation === 'coin' ? (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_45%,rgba(34,47,74,0.85),#070b14_78%)] p-5 pb-14">
            <div className="aspect-square h-full max-h-[88%] overflow-hidden rounded-full border border-[#e0ac5e]/45 bg-[#121926] shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
              <img
                key={src}
                src={src}
                alt={artwork.title}
                loading={priority ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                onError={() => setFailed(true)}
                className="h-full w-full scale-[1.06] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.11]"
              />
            </div>
          </div>
        ) : artwork.presentation === 'contain' ? (
          <div
            className={`flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_50%_42%,rgba(34,47,74,0.75),#070b14_78%)] px-4 pt-4 ${
              showCaption ? 'pb-16' : 'pb-4'
            }`}
          >
            <img
              key={src}
              src={src}
              alt={artwork.title}
              loading={priority ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-contain drop-shadow-[0_10px_24px_rgba(0,0,0,0.55)] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </div>
        ) : (
          <img
            key={src}
            src={src}
            alt={artwork.title}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
              objectTop ? 'object-[center_18%]' : 'object-center'
            }`}
          />
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[var(--surface-low)] px-6 py-8 text-center">
          <Landmark
            className="mb-3 h-7 w-7 text-[var(--accent-brass)] opacity-80"
            aria-hidden="true"
          />
          {artwork.accession && (
            <span className="font-mono text-[11px] tracking-wider text-[var(--accent-sky)]">
              {artwork.accession}
            </span>
          )}
          <span className="mt-1.5 font-serif text-lg leading-snug text-[var(--ink)]">
            {artwork.title}
          </span>
          <span className="mt-1 text-xs text-[var(--ink-muted)]">
            {artwork.source}
          </span>
        </div>
      )}

      {/* Subtle hover zoom cue */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded bg-[#0a101d]/80 px-2.5 py-1 font-mono text-[11px] tracking-wide text-[#f4dfb6] backdrop-blur-sm transition-opacity duration-200 group-hover:bg-[#0a101d]/95"
      >
        <Maximize2 className="h-3 w-3" />
        <span>{copy.enlargeCue}</span>
      </span>

      {showCaption && !failed && (
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#060a13]/95 via-[#060a13]/70 to-transparent ${
            compactCaption ? 'px-3.5 pt-10 pb-3' : 'px-4 pt-12 pb-3.5'
          }`}
        >
          <div
            className={`font-serif leading-snug text-[#f6f1e7] ${
              compactCaption ? 'text-base' : 'text-lg'
            }`}
          >
            {artwork.title}
          </div>
          <div className="mt-0.5 font-mono text-[11px] tracking-wide text-[#e0ac5e]">
            {artwork.meta}
          </div>
        </div>
      )}
    </button>
  );
}

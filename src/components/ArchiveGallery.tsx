import { getMuseumContent } from '../data/museumDataEn';
import { getLocalizedArtwork } from '../data/artworksEn';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import { MuseumImage } from './MuseumImage';

interface ArchiveGalleryProps {
  onInspectArtwork: (artworkId: string) => void;
}

export function ArchiveGallery({ onInspectArtwork }: ArchiveGalleryProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].archive;
  const { archivePlates } = getMuseumContent(lang);

  return (
    <section
      id="galeria"
      aria-labelledby="heading-galeria"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrow}
          </p>
          <h2
            id="heading-galeria"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t.intro}
          </p>
        </div>
        <span className="font-mono text-xs text-[var(--ink-muted)]">
          {t.hint}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {archivePlates.map((plate) => {
          const art = getLocalizedArtwork(plate.artworkId, lang);
          if (!art) return null;
          return (
            <article
              key={plate.artworkId}
              id={`gallery-${plate.artworkId}`}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]"
            >
              <MuseumImage
                artworkId={plate.artworkId}
                onInspect={onInspectArtwork}
                width={760}
                aspectClass="aspect-[4/3]"
                objectTop={plate.objectTop}
                showCaption={false}
                className="rounded-none border-x-0 border-t-0"
              />
              <div className="flex flex-1 flex-col p-4">
                <span className="font-mono text-[11px] text-[var(--accent-sky)]">
                  {plate.slideTag}
                </span>
                <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-[var(--ink)]">
                  {art.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {plate.shortNote}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

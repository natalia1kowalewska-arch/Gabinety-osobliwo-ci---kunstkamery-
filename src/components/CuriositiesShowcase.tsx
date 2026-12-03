import { useEffect, useState } from 'react';
import { ChevronDown, Image as ImageIcon } from 'lucide-react';
import { getMuseumContent } from '../data/museumDataEn';
import { getLocalizedArtwork } from '../data/artworksEn';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import { MuseumImage } from './MuseumImage';

interface CuriositiesShowcaseProps {
  onInspectArtwork: (artworkId: string) => void;
  navCommand?: SearchNavigationCommand | null;
}

export function CuriositiesShowcase({
  onInspectArtwork,
  navCommand,
}: CuriositiesShowcaseProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].curiosities;
  const { curiosityDossiers, commonCabinetElements } = getMuseumContent(lang);

  const [activeId, setActiveId] = useState(curiosityDossiers[0].id);
  const [expandedExhibitIdx, setExpandedExhibitIdx] = useState<number | null>(
    0
  );

  const activeDossier =
    curiosityDossiers.find((d) => d.id === activeId) ?? curiosityDossiers[0];

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'kurioza') return;
    if (navCommand.target.dossierId) {
      setActiveId(navCommand.target.dossierId);
      setExpandedExhibitIdx(navCommand.target.exhibitIdx ?? 0);
    }
  }, [navCommand]);

  return (
    <section
      id="kurioza"
      aria-labelledby="heading-kurioza"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrow}
          </p>
          <h2
            id="heading-kurioza"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {t.intro}
          </p>
        </div>
        <span className="font-mono text-xs text-[var(--accent-brass)]">
          {t.countBadge}
        </span>
      </div>

      {/* Collection Selector Tabs */}
      <div
        role="tablist"
        aria-label={t.tablistAria}
        className="mb-8 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5"
      >
        {curiosityDossiers.map((dossier) => {
          const isAct = dossier.id === activeDossier.id;
          return (
            <button
              key={dossier.id}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => {
                setActiveId(dossier.id);
                setExpandedExhibitIdx(0);
              }}
              className={`flex min-h-[72px] flex-col justify-between rounded-lg border px-4 py-3 text-left transition-colors ${
                isAct
                  ? 'border-[var(--accent-brass)] bg-[var(--surface-high)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-low)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
              }`}
            >
              <span className="tabular-nums font-mono text-[11px] text-[var(--accent-brass)]">
                {dossier.number} · {dossier.period}
              </span>
              <span className="mt-1 font-serif text-base font-medium leading-snug text-[var(--ink)]">
                {dossier.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Collection Dossier */}
      <div
        aria-live="polite"
        className={`grid grid-cols-1 items-start gap-8 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6 lg:p-8 ${
          activeDossier.artworkId ? 'lg:grid-cols-[1.08fr_0.92fr]' : ''
        }`}
      >
        {/* Left / Full-Width: Detailed Curiosities Ledger */}
        <div
          className={`flex flex-col ${activeDossier.artworkId ? '' : 'max-w-4xl'}`}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
            <span className="text-[var(--accent-brass)]">
              {t.dossierPrefix} {activeDossier.number}
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <span className="text-[var(--accent-sky)]">
              {activeDossier.location}
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              ·
            </span>
            <span className="text-[var(--ink-muted)]">
              {activeDossier.period}
            </span>
          </div>

          <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)] sm:text-3xl">
            {activeDossier.title}
          </h3>
          <p className="mt-1 text-sm font-medium text-[var(--accent-brass)]">
            {activeDossier.collector}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            {activeDossier.lead}
          </p>

          {/* Documented Exhibits List (expandable when an exhibit plate exists, clean text-only otherwise) */}
          <ol className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {activeDossier.exhibits.map((ex, idx) => {
              const exhibitArtwork = ex.artworkId
                ? getLocalizedArtwork(ex.artworkId, lang)
                : undefined;
              const isOpen = Boolean(exhibitArtwork && expandedExhibitIdx === idx);

              return (
                <li key={`${activeDossier.id}-${idx}`} className="py-4">
                  {exhibitArtwork ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedExhibitIdx((prev) =>
                          prev === idx ? null : idx
                        )
                      }
                      className="group flex w-full items-start justify-between gap-3 text-left"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="tabular-nums font-mono text-xs text-[var(--accent-brass)]">
                          0{idx + 1}.
                        </span>
                        <div>
                          <h4 className="font-serif text-lg font-medium leading-snug text-[var(--ink)] transition-colors group-hover:text-[var(--accent-brass)] sm:text-xl">
                            {ex.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                            {ex.detail}
                          </p>
                          {ex.statusNote && (
                            <p className="mt-1.5 font-mono text-[11px] text-[var(--accent-sky)]">
                              {t.preservationPrefix} {ex.statusNote}
                            </p>
                          )}
                        </div>
                      </div>

                      <span
                        className={`mt-1 inline-flex shrink-0 items-center gap-1 rounded border px-2 py-1 font-mono text-[11px] transition-colors ${
                          isOpen
                            ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                            : 'border-[var(--border-subtle)] bg-[var(--canvas)] text-[var(--ink-muted)] group-hover:border-[var(--border-strong)] group-hover:text-[var(--ink)]'
                        }`}
                      >
                        <ImageIcon className="h-3 w-3" aria-hidden="true" />
                        <span className="hidden sm:inline">
                          {isOpen ? t.hidePlate : t.showPlate}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  ) : (
                    <div className="flex items-baseline gap-3">
                      <span className="tabular-nums font-mono text-xs text-[var(--accent-brass)]">
                        0{idx + 1}.
                      </span>
                      <div>
                        <h4 className="font-serif text-lg font-medium leading-snug text-[var(--ink)] sm:text-xl">
                          {ex.title}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                          {ex.detail}
                        </p>
                        {ex.statusNote && (
                          <p className="mt-1.5 font-mono text-[11px] text-[var(--accent-sky)]">
                            {t.preservationPrefix} {ex.statusNote}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {isOpen && ex.artworkId && exhibitArtwork && (
                    <div className="mt-4 pl-0 sm:pl-7">
                      <div className="overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--canvas)] p-3">
                        <MuseumImage
                          artworkId={ex.artworkId}
                          onInspect={onInspectArtwork}
                          width={840}
                          aspectClass="aspect-[16/10]"
                          showCaption={false}
                        />
                        <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                          <span className="font-medium text-[var(--ink)]">
                            {exhibitArtwork.title}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--accent-sky)]">
                            {exhibitArtwork.source}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          <p className="mt-5 text-sm leading-relaxed text-[var(--ink)]">
            {activeDossier.highlightNote}
          </p>
        </div>

        {/* Right: Single Primary Museum Plate (shown only when dossier has an artwork) */}
        {activeDossier.artworkId && (
          <div className="flex flex-col">
            <MuseumImage
              artworkId={activeDossier.artworkId}
              onInspect={onInspectArtwork}
              width={1000}
              aspectClass="aspect-[4/3]"
              objectTop={
                activeDossier.artworkId === 'aldrovandi' ||
                activeDossier.artworkId === 'kircher'
              }
            />
          </div>
        )}
      </div>

      {/* Common Elements Illustrated Gallery (with Wikimedia photography, provenance & collection) */}
      <div className="mt-12 border-t border-[var(--border-subtle)] pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
              {t.commonEyebrow}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
              {t.commonTitle}
            </h3>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {t.commonBadge}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {commonCabinetElements.map((item) => (
            <article
              key={item.artworkId}
              id={`common-${item.artworkId}`}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]"
            >
              <MuseumImage
                artworkId={item.artworkId}
                onInspect={onInspectArtwork}
                width={760}
                aspectClass="aspect-[4/3]"
                showCaption={false}
                className="rounded-none border-x-0 border-t-0"
              />
              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h4 className="font-serif text-lg font-medium leading-snug text-[var(--ink)]">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.note}
                  </p>
                </div>

                <dl className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3 text-[11px]">
                  <div>
                    <dt className="font-mono text-[10px] text-[var(--accent-brass)]">
                      {t.provenanceLabel}
                    </dt>
                    <dd className="leading-snug text-[var(--ink)]">
                      {item.provenance}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] text-[var(--accent-sky)]">
                      {t.collectionLabel}
                    </dt>
                    <dd className="leading-snug text-[var(--ink-muted)]">
                      {item.collection}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { type SpecimenCategory } from '../data/museumData';
import { getMuseumContent } from '../data/museumDataEn';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import { filterSpecimensByCategory } from '../utils/museumLogic';
import { MuseumImage } from './MuseumImage';

interface KunstkameraExplorerProps {
  onInspectArtwork: (artworkId: string) => void;
  navCommand?: SearchNavigationCommand | null;
}

export function KunstkameraExplorer({
  onInspectArtwork,
  navCommand,
}: KunstkameraExplorerProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].kunstkamera;
  const { specimens, categoryMeta } = getMuseumContent(lang);

  const [category, setCategory] = useState<SpecimenCategory>('all');
  const [modes, setModes] = useState<Record<string, 'myth' | 'science'>>({});

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'kunstkamera') return;
    if (navCommand.target.specimenCategory) {
      setCategory(navCommand.target.specimenCategory);
    }
  }, [navCommand]);

  const categoryTabs: { id: SpecimenCategory; label: string }[] = [
    { id: 'all', label: `${t.allTabPrefix} (${specimens.length})` },
    { id: 'naturalia', label: 'Naturalia' },
    { id: 'artificialia', label: 'Artificialia' },
    { id: 'exotica', label: 'Exotica' },
    { id: 'mirabilia', label: 'Mirabilia' },
    { id: 'scientificalia', label: 'Scientificalia' },
  ];

  const visibleSpecimens = filterSpecimensByCategory(specimens, category);
  const meta = categoryMeta[category];

  function setSpecimenMode(id: string, mode: 'myth' | 'science') {
    setModes((prev) => ({ ...prev, [id]: mode }));
  }

  return (
    <section
      id="kunstkamera"
      aria-labelledby="heading-kunstkamera"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrow}
          </p>
          <h2
            id="heading-kunstkamera"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
            {t.titleEnd}
          </h2>
        </div>
        <span className="font-mono text-xs text-[var(--accent-mint)]">
          {specimens.length} {t.countSuffix}
        </span>
      </div>

      {/* Category Filter Bar */}
      <div
        role="tablist"
        aria-label={t.tablistAria}
        className="mb-6 flex flex-wrap gap-2"
      >
        {categoryTabs.map((tab) => {
          const isAct = category === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => setCategory(tab.id)}
              className={`min-h-[40px] whitespace-nowrap rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
                isAct
                  ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-low)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Category Summary Header */}
      <div className="mb-8 grid grid-cols-1 gap-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
        <div>
          <p className="font-mono text-xs text-[var(--accent-sky)]">
            {meta.latin}
          </p>
          <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
            {meta.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            {meta.desc}
          </p>
        </div>
        <div className="border-t border-[var(--border-subtle)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p className="font-mono text-xs text-[var(--accent-brass)]">
            {t.tipLabel}
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
            {t.tipBody}
          </p>
        </div>
      </div>

      {/* Specimen Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleSpecimens.map((sp) => {
          const mode = modes[sp.id] ?? 'myth';
          const isScience = mode === 'science';

          return (
            <article
              key={sp.id}
              id={`specimen-${sp.id}`}
              className="flex scroll-mt-24 flex-col justify-between gap-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
            >
              <div>
                <MuseumImage
                  artworkId={sp.artworkId}
                  onInspect={onInspectArtwork}
                  width={760}
                  aspectClass="aspect-[16/10.5]"
                  showCaption={false}
                />

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px]">
                  <span className="text-[var(--accent-brass)]">
                    {sp.catLabel}
                  </span>
                  <span aria-hidden="true" className="text-[var(--border-strong)]">
                    ·
                  </span>
                  <span className="text-[var(--ink-muted)]">{sp.origin}</span>
                </div>

                <h3 className="mt-1.5 font-serif text-xl font-medium leading-snug text-[var(--ink)]">
                  {sp.title}
                </h3>
              </div>

              <div className="flex flex-col gap-3">
                <div
                  role="group"
                  aria-label={`${t.modeGroupPrefix} ${sp.title}`}
                  className="grid grid-cols-2 gap-2"
                >
                  <button
                    type="button"
                    aria-pressed={!isScience}
                    onClick={() => setSpecimenMode(sp.id, 'myth')}
                    className={`min-h-[40px] rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      !isScience
                        ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                        : 'border-[var(--border-subtle)] bg-[var(--surface-low)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t.mythButton}
                  </button>
                  <button
                    type="button"
                    aria-pressed={isScience}
                    onClick={() => setSpecimenMode(sp.id, 'science')}
                    className={`min-h-[40px] rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                      isScience
                        ? 'border-[var(--accent-sky)] bg-[var(--accent-sky-soft)] text-[var(--accent-sky)]'
                        : 'border-[var(--border-subtle)] bg-[var(--surface-low)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {t.scienceButton}
                  </button>
                </div>

                <div className="min-h-[116px] rounded-md border border-[var(--border-subtle)] bg-[var(--canvas)] p-3.5 text-sm leading-relaxed text-[var(--ink)]">
                  <div
                    className={`mb-1 font-mono text-[11px] ${
                      isScience
                        ? 'text-[var(--accent-sky)]'
                        : 'text-[var(--accent-brass)]'
                    }`}
                  >
                    {isScience ? t.scienceHeading : t.mythHeading}
                  </div>
                  {isScience ? sp.science : sp.myth}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

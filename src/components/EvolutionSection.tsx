import { useEffect, useState } from 'react';
import { getMuseumContent } from '../data/museumDataEn';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import { toggleAllRows, toggleRowSelection } from '../utils/museumLogic';
import { MuseumImage } from './MuseumImage';

interface EvolutionSectionProps {
  onInspectArtwork: (artworkId: string) => void;
  navCommand?: SearchNavigationCommand | null;
}

export function EvolutionSection({
  onInspectArtwork,
  navCommand,
}: EvolutionSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].evolution;
  const { comparisonRows, nationalModels } = getMuseumContent(lang);

  const [revealedIds, setRevealedIds] = useState<string[]>(['goal']);

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'ewolucja') return;
    const rowId = navCommand.target.comparisonRowId;
    if (rowId) {
      setRevealedIds((prev) => (prev.includes(rowId) ? prev : [...prev, rowId]));
    }
  }, [navCommand]);

  const allIds = comparisonRows.map((r) => r.id);
  const allOpen =
    allIds.length > 0 && allIds.every((id) => revealedIds.includes(id));

  return (
    <section
      id="ewolucja"
      aria-labelledby="heading-ewolucja"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrow}
          </p>
          <h2
            id="heading-ewolucja"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
          </h2>
        </div>
        <button
          type="button"
          onClick={() => setRevealedIds((prev) => toggleAllRows(prev, allIds))}
          className="min-h-[40px] whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:bg-[var(--surface-high)]"
        >
          {allOpen ? t.hideAll : t.revealAll}
        </button>
      </div>

      {/* Smartphone Stacked Comparison Cards (< md) */}
      <div className="flex flex-col gap-4 md:hidden">
        {comparisonRows.map((row) => {
          const isRevealed = revealedIds.includes(row.id);
          return (
            <div
              key={row.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-4"
            >
              <h3 className="font-serif text-xl font-medium text-[var(--ink)]">
                {row.criterion}
              </h3>

              {isRevealed ? (
                <div className="mt-3 flex flex-col gap-3">
                  <div className="rounded-md border border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] p-3.5 text-sm leading-relaxed text-[var(--ink)]">
                    <div className="mb-1 font-mono text-[11px] text-[var(--accent-brass)]">
                      {t.cabinetHeading}
                    </div>
                    {row.cabinet}
                  </div>
                  <div className="rounded-md border border-[var(--accent-sky)] bg-[var(--accent-sky-soft)] p-3.5 text-sm leading-relaxed text-[var(--ink)]">
                    <div className="mb-1 font-mono text-[11px] text-[var(--accent-sky)]">
                      {t.museumHeading}
                    </div>
                    {row.museum}
                  </div>
                  <button
                    type="button"
                    aria-expanded={true}
                    onClick={() =>
                      setRevealedIds((prev) => toggleRowSelection(prev, row.id))
                    }
                    className="min-h-[38px] w-full rounded-md border border-[var(--border-subtle)] bg-[var(--canvas)] py-1.5 text-center font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                  >
                    {t.hide}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  aria-expanded={false}
                  onClick={() =>
                    setRevealedIds((prev) => toggleRowSelection(prev, row.id))
                  }
                  className="mt-3 min-h-[44px] w-full rounded-md border border-dashed border-[var(--border-strong)] bg-[var(--canvas)] py-2.5 text-center font-mono text-xs text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
                >
                  {t.reveal}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Desktop & Tablet Revealable Comparison Table (>= md) */}
      <div className="hidden overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] md:block">
        <table className="w-full min-w-[680px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border-strong)] bg-[var(--surface-low)] font-mono text-xs text-[var(--ink-muted)]">
              <th className="w-[22%] px-5 py-4 font-medium">
                {t.criterionHeader}
              </th>
              <th className="w-[39%] px-5 py-4 font-medium text-[var(--accent-brass)]">
                {t.cabinetHeading}
              </th>
              <th className="w-[39%] px-5 py-4 font-medium text-[var(--accent-sky)]">
                {t.museumHeading}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {comparisonRows.map((row) => {
              const isRevealed = revealedIds.includes(row.id);
              return (
                <tr key={row.id} className="align-top">
                  <td className="px-5 py-4">
                    <button
                      type="button"
                      aria-expanded={isRevealed}
                      onClick={() =>
                        setRevealedIds((prev) =>
                          toggleRowSelection(prev, row.id)
                        )
                      }
                      className="flex w-full flex-col items-start gap-2 text-left"
                    >
                      <span className="font-serif text-lg font-medium text-[var(--ink)]">
                        {row.criterion}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--accent-brass)]">
                        {isRevealed ? t.hideMinus : t.revealPlus}
                      </span>
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div
                      className={`min-h-[82px] rounded-md border p-4 text-sm leading-relaxed transition-colors ${
                        isRevealed
                          ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink)]'
                          : 'border-dashed border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {isRevealed ? (
                        <>
                          <div className="mb-1 font-mono text-[11px] text-[var(--accent-brass)]">
                            {t.cabinetShort}
                          </div>
                          {row.cabinet}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedIds((prev) =>
                              toggleRowSelection(prev, row.id)
                            )
                          }
                          className="w-full py-2 text-center font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent-brass)]"
                        >
                          {t.reveal}
                        </button>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div
                      className={`min-h-[82px] rounded-md border p-4 text-sm leading-relaxed transition-colors ${
                        isRevealed
                          ? 'border-[var(--accent-sky)] bg-[var(--accent-sky-soft)] text-[var(--ink)]'
                          : 'border-dashed border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--ink-muted)]'
                      }`}
                    >
                      {isRevealed ? (
                        <>
                          <div className="mb-1 font-mono text-[11px] text-[var(--accent-sky)]">
                            {t.museumShort}
                          </div>
                          {row.museum}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedIds((prev) =>
                              toggleRowSelection(prev, row.id)
                            )
                          }
                          className="w-full py-2 text-center font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent-sky)]"
                        >
                          {t.reveal}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 4 National Models (Krzysztof Pomian) */}
      <div className="mt-14">
        <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
          {t.modelsEyebrow}
        </p>
        <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)] sm:text-3xl">
          {t.modelsTitle}
        </h3>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {nationalModels.map((model) => (
            <article
              key={model.artworkId}
              id={`model-${model.artworkId}`}
              className="flex scroll-mt-24 flex-col overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]"
            >
              <MuseumImage
                artworkId={model.artworkId}
                onInspect={onInspectArtwork}
                width={760}
                aspectClass="aspect-[16/10]"
                showCaption={false}
                className="rounded-none border-x-0 border-t-0"
              />
              <div className="flex flex-1 flex-col p-5">
                <span className="font-mono text-[11px] text-[var(--accent-brass)]">
                  {model.tag}
                </span>
                <h4 className="mt-1 font-serif text-xl font-medium text-[var(--ink)]">
                  {model.country}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {model.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';
import { type EraFilter } from '../data/museumData';
import { getMuseumContent } from '../data/museumDataEn';
import { ARTWORKS, getArtworkUrl } from '../data/artworks';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import {
  computeDemocratizationMetrics,
  filterTimelineByEra,
  resolveActiveTimelineId,
} from '../utils/museumLogic';
import { MuseumImage } from './MuseumImage';

interface TimelineSectionProps {
  onInspectArtwork: (artworkId: string) => void;
  navCommand?: SearchNavigationCommand | null;
}

export function TimelineSection({
  onInspectArtwork,
  navCommand,
}: TimelineSectionProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].timeline;
  const { timelineEvents } = getMuseumContent(lang);

  const [era, setEra] = useState<EraFilter>('all');
  const [selectedId, setSelectedId] = useState(timelineEvents[0].id);

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'os-czasu') return;
    if (navCommand.target.timelineEventId) {
      setEra('all');
      setSelectedId(navCommand.target.timelineEventId);
    }
  }, [navCommand]);

  const eraButtons: { id: EraFilter; label: string }[] = [
    { id: 'all', label: t.eraButtons.all },
    { id: 'roots', label: t.eraButtons.roots },
    { id: 'cabinet', label: t.eraButtons.cabinet },
    { id: 'museum', label: t.eraButtons.museum },
  ];

  const filtered = filterTimelineByEra(timelineEvents, era);
  const activeId = resolveActiveTimelineId(filtered, selectedId);
  const activeEvent =
    timelineEvents.find((ev) => ev.id === activeId) ?? timelineEvents[0];

  const chartRows = computeDemocratizationMetrics(timelineEvents, lang);

  return (
    <section
      id="os-czasu"
      aria-labelledby="heading-timeline"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {t.eyebrow}
          </p>
          <h2
            id="heading-timeline"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {t.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {t.titleAccent}
            </em>
          </h2>
        </div>
        <p className="font-mono text-xs text-[var(--ink-muted)]">
          {t.countLabel}
        </p>
      </div>

      {/* Segmented Era Filters */}
      <div
        role="group"
        aria-label={t.filterAria}
        className="mb-8 flex flex-wrap gap-2"
      >
        {eraButtons.map((btn) => {
          const isAct = era === btn.id;
          return (
            <button
              key={btn.id}
              type="button"
              onClick={() => setEra(btn.id)}
              aria-pressed={isAct}
              className={`min-h-[40px] whitespace-nowrap rounded-md border px-4 py-2 text-xs font-medium transition-colors ${
                isAct
                  ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--accent-brass)]'
                  : 'border-[var(--border-subtle)] bg-[var(--surface-low)] text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
              }`}
            >
              {btn.label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Timeline Rail */}
        <div className="flex flex-col gap-2.5">
          {filtered.map((ev) => {
            const art = ARTWORKS[ev.artworkId];
            const isAct = ev.id === activeEvent.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedId(ev.id)}
                aria-pressed={isAct}
                className={`flex w-full items-center gap-3.5 rounded-lg border p-3 text-left transition-colors ${
                  isAct
                    ? 'border-[var(--accent-brass)] bg-[var(--surface-high)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface-low)] hover:border-[var(--border-strong)] hover:bg-[var(--surface)]'
                }`}
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded border border-[var(--border-subtle)] bg-[#070b14]">
                  <img
                    src={getArtworkUrl(art, 260)}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="tabular-nums font-mono text-xs text-[var(--accent-brass)]">
                      {ev.year}
                    </span>
                    <span className="truncate text-xs text-[var(--ink-muted)]">
                      {ev.place}
                    </span>
                  </div>
                  <div className="mt-0.5 font-serif text-lg font-medium leading-snug text-[var(--ink)]">
                    {ev.title}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Active Event Inspector + Comparative Democratization Visualization */}
        <div className="flex flex-col gap-6">
          <div
            aria-live="polite"
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
              <span className="tabular-nums text-[var(--accent-brass)]">
                {activeEvent.year} · {activeEvent.place}
              </span>
              <span className="text-[var(--accent-sky)]">{t.milestoneTag}</span>
            </div>

            <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)] sm:text-[1.7rem]">
              {activeEvent.title}
            </h3>

            <div className="mt-4">
              <MuseumImage
                artworkId={activeEvent.artworkId}
                onInspect={onInspectArtwork}
                width={980}
                aspectClass="aspect-[16/9.5]"
                objectTop={activeEvent.artworkId === 'aldrovandi'}
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
              {activeEvent.summary}
            </p>

            {/* Dual Meters */}
            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-5 sm:grid-cols-2">
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--ink-muted)]">
                    {t.accessLabel}
                  </span>
                  <span className="tabular-nums font-medium text-[var(--accent-brass)]">
                    {activeEvent.access}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-high)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-brass)] transition-all duration-300"
                    style={{ width: `${activeEvent.access}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--ink-muted)]">
                    {t.scienceLabel}
                  </span>
                  <span className="tabular-nums font-medium text-[var(--accent-sky)]">
                    {activeEvent.science}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-[var(--surface-high)]">
                  <div
                    className="h-full rounded-full bg-[var(--accent-sky)] transition-all duration-300"
                    style={{ width: `${activeEvent.science}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Paired Horizontal Bar Chart: Democratization Trajectory */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5 sm:p-6">
            <div>
              <div className="font-mono text-xs text-[var(--accent-sky)]">
                {t.chartEyebrow}
              </div>
              <h3 className="mt-1 font-serif text-xl font-medium text-[var(--ink)]">
                {t.chartTitle}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                {t.chartDesc}
              </p>
            </div>

            {/* Phase Band Legend */}
            <div className="mt-5 hidden grid-cols-[118px_1fr_92px] items-center gap-3 border-b border-[var(--border-subtle)] pb-2 font-mono text-[10px] text-[var(--ink-muted)] sm:grid">
              <span>{t.colEra}</span>
              <div className="grid grid-cols-3 text-center">
                <span className="border-r border-dashed border-[var(--border-subtle)]">
                  {t.phase1}
                </span>
                <span className="border-r border-dashed border-[var(--border-subtle)]">
                  {t.phase2}
                </span>
                <span>{t.phase3}</span>
              </div>
              <span className="text-right">{t.colValues}</span>
            </div>

            {/* Interactive Paired Bar Rows */}
            <div
              role="list"
              aria-label={t.chartListAria}
              className="mt-3 flex flex-col gap-2"
            >
              {chartRows.map((row) => {
                const isAct = row.id === activeEvent.id;
                return (
                  <button
                    key={row.id}
                    type="button"
                    onClick={() => {
                      setEra('all');
                      setSelectedId(row.id);
                    }}
                    aria-pressed={isAct}
                    className={`group grid w-full grid-cols-1 gap-2 rounded-md border px-3 py-2.5 text-left transition-colors sm:grid-cols-[118px_1fr_92px] sm:items-center sm:gap-3 ${
                      isAct
                        ? 'border-[var(--accent-brass)] bg-[var(--surface-high)]'
                        : 'border-transparent bg-[var(--canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {/* Label & Phase */}
                    <div className="flex items-baseline justify-between gap-2 sm:block">
                      <div
                        className={`tabular-nums font-mono text-xs font-medium ${
                          isAct
                            ? 'text-[var(--accent-brass)]'
                            : 'text-[var(--ink)]'
                        }`}
                      >
                        {row.label}
                      </div>
                      <div className="truncate text-[11px] text-[var(--ink-muted)]">
                        {row.phase}
                      </div>
                    </div>

                    {/* Paired Bar Track with Phase Guide Lines */}
                    <div className="relative flex flex-col gap-1.5 py-0.5">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-[30%] w-px border-l border-dashed border-[var(--border-subtle)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-0 bottom-0 left-[70%] w-px border-l border-dashed border-[var(--border-subtle)]"
                      />
                      <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--surface-low)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-brass)] transition-all duration-300"
                          style={{ width: `${row.access}%` }}
                        />
                      </div>
                      <div className="relative h-2 w-full overflow-hidden rounded-full bg-[var(--surface-low)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent-sky)] transition-all duration-300"
                          style={{ width: `${row.science}%` }}
                        />
                      </div>
                    </div>

                    {/* Exact Tabular Values */}
                    <div className="tabular-nums flex items-center justify-end gap-2 font-mono text-xs sm:justify-end">
                      <span className="font-medium text-[var(--accent-brass)]">
                        {row.access}%
                      </span>
                      <span className="text-[var(--border-strong)]">/</span>
                      <span className="text-[var(--accent-sky)]">
                        {row.science}%
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Chart Legend */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 font-mono text-xs">
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2 text-[var(--accent-brass)]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-5 rounded-full bg-[var(--accent-brass)]"
                  />
                  {t.accessLabel}
                </span>
                <span className="inline-flex items-center gap-2 text-[var(--accent-sky)]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-5 rounded-full bg-[var(--accent-sky)]"
                  />
                  {t.scienceLabel}
                </span>
              </div>
              <span className="text-[11px] text-[var(--ink-muted)]">
                {t.clickRowHint}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

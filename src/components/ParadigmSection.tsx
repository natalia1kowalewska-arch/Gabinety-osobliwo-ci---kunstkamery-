import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getArtworkUrl } from '../data/artworks';
import { getLocalizedArtwork } from '../data/artworksEn';
import { getMuseumContent } from '../data/museumDataEn';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationCommand } from '../App';
import { MuseumImage } from './MuseumImage';

interface ParadigmSectionProps {
  onInspectArtwork: (artworkId: string) => void;
  navCommand?: SearchNavigationCommand | null;
}

export function ParadigmSection({
  onInspectArtwork,
  navCommand,
}: ParadigmSectionProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].paradigm;
  const { paradigmStages, earlyCabinets } = getMuseumContent(lang);

  const [activeStageId, setActiveStageId] = useState(paradigmStages[0].id);
  const [activeCabinetId, setActiveCabinetId] = useState(earlyCabinets[0].id);

  useEffect(() => {
    if (!navCommand || navCommand.target.sectionId !== 'paradygmat') return;
    if (navCommand.target.stageId) {
      setActiveStageId(navCommand.target.stageId);
    }
    if (navCommand.target.cabinetId) {
      setActiveCabinetId(navCommand.target.cabinetId);
    }
  }, [navCommand]);

  const activeStage =
    paradigmStages.find((s) => s.id === activeStageId) ?? paradigmStages[0];
  const activeCabinet =
    earlyCabinets.find((c) => c.id === activeCabinetId) ?? earlyCabinets[0];

  return (
    <section
      id="paradygmat"
      aria-labelledby="heading-paradygmat"
      className="border-b border-[var(--border-subtle)] py-16 lg:py-20"
    >
      {/* Section Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
            {copy.eyebrow}
          </p>
          <h2
            id="heading-paradygmat"
            className="mt-1.5 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl"
          >
            {copy.titleStart}
            <em className="font-normal italic text-[var(--accent-brass)]">
              {copy.titleAccent}
            </em>
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-muted)]">{copy.hint}</p>
      </div>

      {/* 4 Paradigm Stages Interactive Grid */}
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
        <div
          role="tablist"
          aria-label={copy.tablistAria}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {paradigmStages.map((stage) => {
            const art = getLocalizedArtwork(stage.artworkId, lang);
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStageId(stage.id)}
                className={`group flex flex-col overflow-hidden rounded-lg border text-left transition-colors ${
                  isActive
                    ? 'border-[var(--accent-brass)] bg-[var(--surface-high)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-high)]'
                }`}
              >
                <div className="h-32 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#070b14]">
                  {art && (
                    <img
                      src={getArtworkUrl(art, 520)}
                      alt={art.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <div className="font-mono text-[11px] tracking-wide text-[var(--accent-sky)]">
                    {stage.step} · {stage.period}
                  </div>
                  <div className="mt-1 font-serif text-xl font-medium leading-snug text-[var(--ink)]">
                    {stage.title}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {stage.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector */}
        <div
          aria-live="polite"
          className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-6"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono tracking-wide text-[var(--accent-sky)]">
                {activeStage.step} · {activeStage.period}
              </span>
              <span className="font-mono tracking-wide text-[var(--accent-brass)]">
                {activeStage.classification}
              </span>
            </div>

            <MuseumImage
              artworkId={activeStage.artworkId}
              onInspect={onInspectArtwork}
              width={960}
              aspectClass="aspect-[16/10]"
            />

            <h3 className="mt-5 font-serif text-2xl font-medium text-[var(--ink)]">
              {activeStage.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)] sm:text-base">
              {activeStage.thesis}
            </p>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] tracking-wide text-[var(--accent-sky)]">
                {copy.keyFiguresLabel}
              </dt>
              <dd className="mt-1 text-sm text-[var(--ink-muted)]">
                {activeStage.keyFigures}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] tracking-wide text-[var(--accent-brass)]">
                {copy.shiftLabel}
              </dt>
              <dd className="mt-1 text-sm text-[var(--ink-muted)]">
                {activeStage.shift}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Sub-module inside Part 1: Earliest known cabinets */}
      <div
        id="pierwsze-gabinety"
        className="mt-14 scroll-mt-24 border-t border-[var(--border-subtle)] pt-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs tracking-wider text-[var(--accent-brass)]">
              {copy.earlyEyebrow}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)] sm:text-3xl">
              {copy.earlyTitle}
            </h3>
          </div>
          <p className="max-w-md text-sm text-[var(--ink-muted)]">
            {copy.earlySubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Selectable Founding Cabinets List */}
          <div className="divide-y divide-[var(--border-subtle)] rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]">
            {earlyCabinets.map((cab) => {
              const isSelected = cab.id === activeCabinet.id;
              return (
                <button
                  key={cab.id}
                  type="button"
                  onClick={() => setActiveCabinetId(cab.id)}
                  aria-pressed={isSelected}
                  className={`flex w-full flex-col gap-1.5 px-5 py-4 text-left transition-colors ${
                    isSelected
                      ? 'bg-[var(--surface-high)]'
                      : 'hover:bg-[var(--surface-low)]'
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-serif text-xl font-medium text-[var(--ink)]">
                      {cab.creator}
                    </span>
                    <span className="tabular-nums font-mono text-xs text-[var(--accent-brass)]">
                      {cab.year} · {cab.location}
                    </span>
                  </div>
                  <div className="font-mono text-[11px] tracking-wide text-[var(--accent-sky)]">
                    {cab.role}
                  </div>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {cab.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Highlighted Founding Cabinet Visual Dossier */}
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5">
            <div className="mb-3 flex items-center justify-between gap-2 font-mono text-xs">
              <span className="text-[var(--accent-brass)]">
                {activeCabinet.year} · {activeCabinet.location}
              </span>
              <span className="text-[var(--accent-sky)]">
                {activeCabinet.role}
              </span>
            </div>

            <MuseumImage
              artworkId={activeCabinet.artworkId}
              onInspect={onInspectArtwork}
              width={900}
              aspectClass="aspect-[4/3]"
              objectTop={activeCabinet.artworkId === 'aldrovandi'}
            />

            <h4 className="mt-4 font-serif text-2xl font-medium text-[var(--ink)]">
              {activeCabinet.creator}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
              {activeCabinet.summary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

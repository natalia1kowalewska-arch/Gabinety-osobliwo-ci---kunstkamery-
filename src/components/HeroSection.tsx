import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowDownRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getMuseumContent } from '../data/museumDataEn';
import { UI_COPY } from '../data/uiCopy';
import { wrapCarouselIndex } from '../utils/museumLogic';
import { MuseumImage } from './MuseumImage';

interface HeroSectionProps {
  onInspectArtwork: (artworkId: string) => void;
}

export function HeroSection({ onInspectArtwork }: HeroSectionProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].hero;
  const { kpiSlides } = getMuseumContent(lang);

  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setSlideIndex((prev) => wrapCarouselIndex(prev, 1, kpiSlides.length));
    }, 5500);
    return () => window.clearInterval(id);
  }, [paused, kpiSlides.length]);

  const activeSlide = kpiSlides[slideIndex] ?? kpiSlides[0];

  return (
    <section
      id="top"
      className="hero-backdrop border-b border-[var(--border-subtle)] py-12 lg:py-16"
    >
      <div className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.12fr_0.98fr] lg:gap-12">
          {/* Left Column: Editorial Lead & Pull Quote */}
          <div className="flex flex-col">
            <p className="font-mono text-xs tracking-wider text-[var(--accent-sky)]">
              {copy.eyebrow}
            </p>

            <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.07] tracking-tight text-[var(--ink)] sm:text-5xl lg:text-[3.85rem]">
              {copy.h1Start}
              <em className="font-normal italic text-[var(--accent-brass)]">
                {copy.h1Accent}
              </em>
              {copy.h1End}
            </h1>

            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              {copy.leadPart1}
              <em className="text-[var(--ink)]">{copy.leadItalic}</em>
              {copy.leadPart2}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#kurioza"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md bg-[var(--accent-brass)] px-5 py-2.5 text-sm font-medium text-[var(--accent-brass-contrast)] transition-opacity hover:opacity-90"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#kunstkamera"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-transparent px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:bg-[var(--surface)]"
              >
                <span>{copy.ctaSecondary}</span>
              </a>
            </div>

            {/* Editorial Pull Quote */}
            <figure className="mt-10 border-y border-[var(--border-subtle)] py-6">
              <blockquote className="font-serif text-xl italic leading-relaxed text-[var(--ink)] sm:text-[1.35rem]">
                {copy.quote}
              </blockquote>
              <figcaption className="mt-3 font-mono text-xs tracking-wide text-[var(--accent-sky)]">
                {copy.quoteCaption}
              </figcaption>
            </figure>
          </div>

          {/* Right Column: Dominant Museum Plate + Interactive Key Figures Carousel */}
          <div className="flex flex-col gap-5">
            <MuseumImage
              artworkId="remps"
              onInspect={onInspectArtwork}
              width={1080}
              aspectClass="aspect-[16/10.5]"
              priority
            />

            {/* Key Figures Interactive Carousel */}
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label={copy.carouselAria}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-xs tracking-wide text-[var(--accent-sky)]">
                    {activeSlide.label}
                  </div>
                  <div className="tabular-nums mt-1 font-serif text-3xl font-medium text-[var(--ink)] sm:text-4xl">
                    {activeSlide.value}
                  </div>
                </div>
                <span className="tabular-nums font-mono text-xs text-[var(--ink-muted)]">
                  {slideIndex + 1} / {kpiSlides.length}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {activeSlide.note}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) =>
                        wrapCarouselIndex(prev, -1, kpiSlides.length)
                      )
                    }
                    aria-label={copy.prevFact}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIndex((prev) =>
                        wrapCarouselIndex(prev, 1, kpiSlides.length)
                      )
                    }
                    aria-label={copy.nextFact}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--canvas)] text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:text-[var(--accent-brass)]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div
                  className="flex items-center gap-2"
                  role="tablist"
                  aria-label={copy.selectSlideAria}
                >
                  {kpiSlides.map((s, idx) => {
                    const isAct = idx === slideIndex;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={isAct}
                        aria-label={`${copy.slideLabelPrefix} ${idx + 1}: ${s.label}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                          isAct
                            ? 'w-7 bg-[var(--accent-brass)]'
                            : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--ink-muted)]'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <MuseumImage
              artworkId="salle_saisons"
              onInspect={onInspectArtwork}
              width={960}
              aspectClass="aspect-[16/7.5]"
              compactCaption
            />
          </div>
        </div>
      </div>
    </section>
  );
}

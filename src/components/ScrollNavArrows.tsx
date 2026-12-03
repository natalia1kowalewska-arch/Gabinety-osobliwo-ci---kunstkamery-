import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import {
  PAGE_SECTION_IDS,
  computeVerticalNavStep,
  getActiveSectionIndex,
} from '../utils/sectionNavigation';

interface ScrollNavArrowsProps {
  hidden?: boolean;
}

const STICKY_HEADER_OFFSET = 76;

function readSectionOffsets(): number[] {
  const offsets: number[] = [];
  for (const id of PAGE_SECTION_IDS) {
    if (id === 'top') {
      offsets.push(0);
      continue;
    }
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - STICKY_HEADER_OFFSET;
      offsets.push(Math.max(0, Math.round(top)));
    }
  }
  return offsets;
}

export function ScrollNavArrows({ hidden = false }: ScrollNavArrowsProps) {
  const { lang } = useLanguage();
  const copy = UI_COPY[lang].scrollNav;

  const [navState, setNavState] = useState<{
    canGoUp: boolean;
    canGoDown: boolean;
    activeIndex: number;
    total: number;
  }>({
    canGoUp: false,
    canGoDown: true,
    activeIndex: 0,
    total: PAGE_SECTION_IDS.length,
  });

  const syncScrollState = useCallback(() => {
    const offsets = readSectionOffsets();
    const y = window.scrollY;
    const vh = window.innerHeight;
    const docH = document.documentElement.scrollHeight;

    const upTarget = computeVerticalNavStep('up', y, vh, docH, offsets);
    const downTarget = computeVerticalNavStep('down', y, vh, docH, offsets);
    const activeIndex = getActiveSectionIndex(y, offsets);

    setNavState({
      canGoUp: upTarget !== null,
      canGoDown: downTarget !== null,
      activeIndex,
      total: Math.max(1, offsets.length),
    });
  }, []);

  useEffect(() => {
    syncScrollState();
    window.addEventListener('scroll', syncScrollState, { passive: true });
    window.addEventListener('resize', syncScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncScrollState);
      window.removeEventListener('resize', syncScrollState);
    };
  }, [syncScrollState]);

  function handleStep(direction: 'up' | 'down') {
    const offsets = readSectionOffsets();
    const target = computeVerticalNavStep(
      direction,
      window.scrollY,
      window.innerHeight,
      document.documentElement.scrollHeight,
      offsets
    );
    if (target === null) return;
    window.scrollTo({ top: target, behavior: 'smooth' });
  }

  if (hidden) return null;

  return (
    <nav
      aria-label={copy.groupAria}
      className="fixed right-3 bottom-4 z-40 flex flex-col items-center overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)]/95 shadow-[0_12px_32px_rgba(0,0,0,0.42)] backdrop-blur-md sm:right-5 sm:bottom-6"
    >
      <button
        type="button"
        onClick={() => handleStep('up')}
        disabled={!navState.canGoUp}
        aria-label={copy.upAria}
        title={copy.upTitle}
        className="flex h-11 w-11 items-center justify-center text-[var(--ink)] transition-colors hover:bg-[var(--surface-high)] hover:text-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-brass)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[var(--ink)]"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </button>

      <div
        aria-hidden="true"
        className="w-full border-y border-[var(--border-subtle)] bg-[var(--surface-low)] py-1 text-center tabular-nums font-mono text-[10px] leading-none text-[var(--accent-brass)]"
      >
        {navState.activeIndex + 1}/{navState.total}
      </div>

      <button
        type="button"
        onClick={() => handleStep('down')}
        disabled={!navState.canGoDown}
        aria-label={copy.downAria}
        title={copy.downTitle}
        className="flex h-11 w-11 items-center justify-center text-[var(--ink)] transition-colors hover:bg-[var(--surface-high)] hover:text-[var(--accent-brass)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-brass)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[var(--ink)]"
      >
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  );
}

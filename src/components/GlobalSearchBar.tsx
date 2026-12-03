import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Maximize2, Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import {
  buildSiteSearchIndex,
  searchSiteEntries,
  type SearchNavigationTarget,
  type SiteSearchEntry,
} from '../utils/siteSearch';

interface GlobalSearchBarProps {
  onNavigate: (target: SearchNavigationTarget) => void;
  onInspectArtwork: (artworkId: string) => void;
}

export function GlobalSearchBar({
  onNavigate,
  onInspectArtwork,
}: GlobalSearchBarProps) {
  const { lang } = useLanguage();
  const t = UI_COPY[lang].search;

  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const index = useMemo(() => buildSiteSearchIndex(lang), [lang]);
  const results = useMemo(
    () => searchSiteEntries(index, query, 10),
    [index, query]
  );

  useEffect(() => {
    setActiveIndex(0);
  }, [query, lang]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  function selectEntry(entry: SiteSearchEntry) {
    onNavigate(entry.target);
    setIsOpen(false);
    inputRef.current?.blur();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false);
      inputRef.current?.blur();
      return;
    }
    if (!isOpen || results.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const targetEntry = results[activeIndex] ?? results[0];
      if (targetEntry) selectEntry(targetEntry);
    }
  }

  const showDropdown = isOpen && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full lg:w-[205px] xl:w-[240px]">
      <div className="relative flex items-center">
        <Search
          className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--accent-brass)]"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls="global-search-results"
          aria-autocomplete="list"
          aria-label={t.ariaLabel}
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder={t.placeholder}
          className="min-h-[38px] w-full rounded-md border border-[var(--border-strong)] bg-[var(--surface)] py-1.5 pr-8 pl-9 text-xs text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition-colors focus:border-[var(--accent-brass)] focus:outline-none sm:min-h-[40px] sm:text-xs"
        />
        {query.length > 0 && (
          <button
            type="button"
            aria-label={t.clearAria}
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            className="absolute right-2 inline-flex h-6 w-6 items-center justify-center rounded text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      {showDropdown && (
        <div
          id="global-search-results"
          role="listbox"
          aria-label={t.resultsAria}
          className="absolute top-[calc(100%+8px)] right-0 left-0 z-50 overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl lg:left-auto lg:w-[440px]"
        >
          <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--surface-low)] px-3.5 py-2 font-mono text-[11px] text-[var(--ink-muted)]">
            <span>{t.countLabel(results.length)}</span>
            <span className="truncate pl-2 text-[var(--accent-brass)]">
              {query.trim()}
            </span>
          </div>

          {results.length === 0 ? (
            <div className="p-4 text-sm">
              <p className="font-medium text-[var(--ink)]">{t.noResults}</p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                {t.noResultsHint}
              </p>
            </div>
          ) : (
            <ul className="max-h-[60vh] divide-y divide-[var(--border-subtle)] overflow-y-auto overscroll-contain">
              {results.map((entry, idx) => {
                const isHighlighted = idx === activeIndex;
                return (
                  <li
                    key={entry.id}
                    role="option"
                    aria-selected={isHighlighted}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`flex items-stretch gap-2 px-3.5 py-2.5 transition-colors ${
                      isHighlighted
                        ? 'bg-[var(--surface-high)]'
                        : 'hover:bg-[var(--surface-high)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => selectEntry(entry)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px]">
                        <span className="text-[var(--accent-sky)]">
                          {entry.sectionLabel}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[var(--border-strong)]"
                        >
                          ·
                        </span>
                        <span className="truncate text-[var(--ink-muted)]">
                          {entry.subtitle}
                        </span>
                      </div>
                      <div className="mt-0.5 font-serif text-base font-medium leading-snug text-[var(--ink)]">
                        {entry.title}
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-muted)]">
                        {entry.snippet}
                      </p>
                    </button>

                    <div className="flex shrink-0 flex-col items-end justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => selectEntry(entry)}
                        aria-label={`${t.goToSection}: ${entry.title}`}
                        className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--canvas)] px-2 py-1 font-mono text-[10px] text-[var(--accent-brass)] transition-colors hover:border-[var(--accent-brass)]"
                      >
                        <span>{t.goToSection}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </button>

                      {entry.artworkId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(false);
                            onInspectArtwork(entry.artworkId!);
                          }}
                          aria-label={`${t.inspectButton}: ${entry.title}`}
                          className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--canvas)] px-2 py-1 font-mono text-[10px] text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                        >
                          <Maximize2 className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{t.inspectButton}</span>
                        </button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

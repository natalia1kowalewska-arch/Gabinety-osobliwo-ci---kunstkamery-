import { Languages, Moon, Sun } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { UI_COPY } from '../data/uiCopy';
import type { SearchNavigationTarget } from '../utils/siteSearch';
import { GlobalSearchBar } from './GlobalSearchBar';

interface TopNavProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigateSearch: (target: SearchNavigationTarget) => void;
  onInspectArtwork: (artworkId: string) => void;
}

export function TopNav({
  theme,
  onToggleTheme,
  onNavigateSearch,
  onInspectArtwork,
}: TopNavProps) {
  const { lang, toggleLang } = useLanguage();
  const copy = UI_COPY[lang].nav;

  return (
    <header className="relative z-30 border-b border-[var(--border-subtle)] bg-[var(--canvas)]/95 backdrop-blur-md lg:sticky lg:top-0">
      <div className="mx-auto flex max-w-[1220px] flex-wrap items-center justify-between gap-x-3 gap-y-2.5 px-4 py-3 sm:gap-x-4 sm:px-6 lg:flex-nowrap lg:gap-4 lg:px-8 lg:py-3.5 xl:gap-6">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#top"
          className="min-w-0 truncate font-serif text-[15px] font-medium tracking-tight text-[var(--ink)] transition-colors hover:text-[var(--accent-brass)] sm:shrink-0 sm:text-lg xl:text-xl"
        >
          {copy.brand}
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label={copy.ariaMain}
          className="order-4 flex w-full items-center gap-5 overflow-x-auto pb-0.5 text-sm font-medium text-[var(--ink-muted)] lg:order-2 lg:w-auto lg:gap-4 lg:overflow-visible lg:pb-0 xl:gap-6"
        >
          {copy.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="shrink-0 whitespace-nowrap py-1 transition-colors hover:text-[var(--accent-brass)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Global Search Bar with Magnifying Glass */}
        <div className="order-3 w-full lg:order-3 lg:w-auto">
          <GlobalSearchBar
            onNavigate={onNavigateSearch}
            onInspectArtwork={onInspectArtwork}
          />
        </div>

        {/* Zone 4: Language toggle + Theme toggle */}
        <div className="order-2 flex shrink-0 items-center gap-2 lg:order-4">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={copy.langButtonAria}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:bg-[var(--surface-high)] sm:min-h-[40px] sm:gap-2 sm:px-3 xl:px-3.5"
          >
            <Languages
              className="h-3.5 w-3.5 text-[var(--accent-sky)]"
              aria-hidden="true"
            />
            <span className="xl:hidden">{copy.langButtonShort}</span>
            <span className="hidden xl:inline">{copy.langButtonFull}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? copy.switchToLight : copy.switchToDark
            }
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-brass)] hover:bg-[var(--surface-high)] sm:min-h-[40px] sm:gap-2 sm:px-3 xl:px-3.5"
          >
            {theme === 'dark' ? (
              <>
                <Sun
                  className="h-3.5 w-3.5 text-[var(--accent-brass)]"
                  aria-hidden="true"
                />
                <span className="hidden xl:inline">{copy.lightLabel}</span>
              </>
            ) : (
              <>
                <Moon
                  className="h-3.5 w-3.5 text-[var(--accent-brass)]"
                  aria-hidden="true"
                />
                <span className="hidden xl:inline">{copy.darkLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

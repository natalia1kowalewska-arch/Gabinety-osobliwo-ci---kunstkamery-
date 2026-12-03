import { useEffect, useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { UI_COPY } from './data/uiCopy';
import type { SearchNavigationTarget } from './utils/siteSearch';
import { TopNav } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { ParadigmSection } from './components/ParadigmSection';
import { TimelineSection } from './components/TimelineSection';
import { CuriositiesShowcase } from './components/CuriositiesShowcase';
import { KunstkameraExplorer } from './components/KunstkameraExplorer';
import { EvolutionSection } from './components/EvolutionSection';
import { ArchiveGallery } from './components/ArchiveGallery';
import { StudySection } from './components/StudySection';
import { LightboxModal } from './components/LightboxModal';
import { ScrollNavArrows } from './components/ScrollNavArrows';

export interface SearchNavigationCommand {
  target: SearchNavigationTarget;
  nonce: number;
}

function MuseumAppShell() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [lightboxArtworkId, setLightboxArtworkId] = useState<string | null>(null);
  const [navCommand, setNavCommand] = useState<SearchNavigationCommand | null>(
    null
  );
  const { lang } = useLanguage();
  const copy = UI_COPY[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  function handleNavigateSearch(target: SearchNavigationTarget) {
    setNavCommand({ target, nonce: Date.now() });

    const specificAnchorId =
      target.commonElementAnchor ??
      (target.specimenId ? `specimen-${target.specimenId}` : undefined) ??
      target.nationalModelAnchor ??
      (target.galleryArtworkId
        ? `gallery-${target.galleryArtworkId}`
        : undefined) ??
      (target.cabinetId ? 'pierwsze-gabinety' : undefined) ??
      target.sectionId;

    window.setTimeout(() => {
      const el =
        document.getElementById(specificAnchorId) ??
        document.getElementById(target.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }

  return (
    <div className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">
      <TopNav
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
        }
        onNavigateSearch={handleNavigateSearch}
        onInspectArtwork={setLightboxArtworkId}
      />

      <HeroSection onInspectArtwork={setLightboxArtworkId} />

      <main className="mx-auto max-w-[1220px] px-5 lg:px-8">
        <ParadigmSection
          onInspectArtwork={setLightboxArtworkId}
          navCommand={navCommand}
        />
        <TimelineSection
          onInspectArtwork={setLightboxArtworkId}
          navCommand={navCommand}
        />
        <CuriositiesShowcase
          onInspectArtwork={setLightboxArtworkId}
          navCommand={navCommand}
        />
        <KunstkameraExplorer
          onInspectArtwork={setLightboxArtworkId}
          navCommand={navCommand}
        />
        <EvolutionSection
          onInspectArtwork={setLightboxArtworkId}
          navCommand={navCommand}
        />
        <ArchiveGallery onInspectArtwork={setLightboxArtworkId} />
        <StudySection navCommand={navCommand} />

        <footer className="flex flex-col gap-3 border-t border-[var(--border-subtle)] py-10 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <strong className="font-medium text-[var(--ink)]">
              {copy.footer.title}
            </strong>{' '}
            {copy.footer.subtitle}
          </div>
          <div className="font-medium text-[var(--ink)]">
            {copy.footer.attribution}
          </div>
        </footer>
      </main>

      <ScrollNavArrows hidden={Boolean(lightboxArtworkId)} />

      <LightboxModal
        artworkId={lightboxArtworkId}
        onClose={() => setLightboxArtworkId(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MuseumAppShell />
    </LanguageProvider>
  );
}

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeChartPoints,
  computeDemocratizationMetrics,
  evaluateQuizRank,
  filterSpecimensByCategory,
  filterTimelineByEra,
  resolveActiveTimelineId,
  searchGlossary,
  toggleAllRows,
  toggleRowSelection,
  wrapCarouselIndex,
} from './museumLogic';
import { ARTWORKS, getArtworkUrl } from '../data/artworks';
import { ARTWORKS_EN, getLocalizedArtwork } from '../data/artworksEn';
import {
  COMMON_CABINET_ELEMENTS,
  CURIOSITY_DOSSIERS,
  EARLY_CABINETS,
  GLOSSARY_TERMS,
  QUIZ_QUESTIONS,
  SPECIMENS,
  TIMELINE_EVENTS,
} from '../data/museumData';
import { getMuseumContent } from '../data/museumDataEn';
import {
  buildSiteSearchIndex,
  normalizeSearchText,
  searchSiteEntries,
} from './siteSearch';
import {
  computeVerticalNavStep,
  getActiveSectionIndex,
} from './sectionNavigation';

test('Limbourg artwork carries the updated Polish description', () => {
  assert.equal(
    ARTWORKS.berry.title,
    'Bracia Limbourg — Słynny kodeks miniatur stworzony na zamówienie księcia de Berry'
  );
});

test('all 5 curiosity dossiers resolve valid URLs, Kircher uses local engravings, and Dossier 05 is text-only', () => {
  assert.equal(CURIOSITY_DOSSIERS.length, 5);
  const peterPl = CURIOSITY_DOSSIERS.find((d) => d.id === 'peter-macabre');
  const peterEn = getMuseumContent('en').curiosityDossiers.find(
    (d) => d.id === 'peter-macabre'
  );
  assert.ok(peterPl && peterEn);
  assert.equal(peterPl.artworkId, undefined);
  assert.equal(peterEn.artworkId, undefined);
  assert.equal(peterPl.exhibits.length, 3);
  assert.ok(peterPl.exhibits.every((ex) => ex.artworkId === undefined));
  assert.ok(peterEn.exhibits.every((ex) => ex.artworkId === undefined));

  for (const dossier of CURIOSITY_DOSSIERS) {
    if (dossier.artworkId) {
      assert.ok(ARTWORKS[dossier.artworkId], `Missing artwork ${dossier.artworkId}`);
    }
    for (const ex of dossier.exhibits) {
      if (ex.artworkId) {
        assert.ok(ARTWORKS[ex.artworkId], `Missing exhibit artwork for ${ex.title}`);
        const url = getArtworkUrl(ARTWORKS[ex.artworkId], 960);
        assert.ok(
          url.startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/') ||
            url.startsWith('/assets/aistudio/'),
          `Unexpected URL for ${ex.artworkId}: ${url}`
        );
      }
    }
  }
  const kircher = CURIOSITY_DOSSIERS.find((d) => d.id === 'kircher-inventions');
  assert.ok(kircher);
  assert.equal(
    getArtworkUrl(ARTWORKS[kircher.exhibits[0].artworkId!]),
    '/assets/aistudio/1796258769093_c333beb4.jpg'
  );
  assert.equal(
    getArtworkUrl(ARTWORKS[kircher.exhibits[2].artworkId!]),
    '/assets/aistudio/1796259390200_453304b2.jpg'
  );
  assert.equal(COMMON_CABINET_ELEMENTS.length, 5);
  for (const item of COMMON_CABINET_ELEMENTS) {
    assert.ok(item.provenance.length > 0);
    assert.ok(item.collection.length > 0);
    assert.ok(ARTWORKS[item.artworkId]);
    const url = getArtworkUrl(ARTWORKS[item.artworkId], 960);
    assert.ok(url.startsWith('https://commons.wikimedia.org/wiki/Special:FilePath/'));
  }
});

test('no data string refers to sources (źródło / źródła / źródłach)', () => {
  const serialized = JSON.stringify({
    ARTWORKS,
    COMMON_CABINET_ELEMENTS,
    CURIOSITY_DOSSIERS,
    EARLY_CABINETS,
    GLOSSARY_TERMS,
    QUIZ_QUESTIONS,
    SPECIMENS,
    TIMELINE_EVENTS,
  }).toLowerCase();
  assert.equal(serialized.includes('źródł'), false);
  assert.equal(serialized.includes('źródeł'), false);
  assert.equal(serialized.includes('źródle'), false);
});

test('quiz contains 20 questions including 5 from the curiosities section', () => {
  assert.equal(QUIZ_QUESTIONS.length, 20);
  const allQuestionsText = QUIZ_QUESTIONS.map((q) => q.q).join('\n');
  assert.ok(allQuestionsText.includes('zamku Ambras'));
  assert.ok(allQuestionsText.includes('Ulisse Aldrovandiego'));
  assert.ok(allQuestionsText.includes('roślinna owieczka z Tartarii'));
  assert.ok(allQuestionsText.includes('Museum Kircherianum'));
  assert.ok(allQuestionsText.includes('Kunstkamerę cara Piotra I'));
});

test('filterTimelineByEra and resolveActiveTimelineId behave predictably', () => {
  const museumOnly = filterTimelineByEra(TIMELINE_EVENTS, 'museum');
  assert.equal(museumOnly.length, 2);
  assert.equal(resolveActiveTimelineId(museumOnly, 'arcy'), 'belvedere');
  assert.equal(resolveActiveTimelineId(museumOnly, 'louvre_lenoir'), 'louvre_lenoir');
});

test('filterSpecimensByCategory returns accurate slices across all 5 categories', () => {
  assert.equal(filterSpecimensByCategory(SPECIMENS, 'all').length, SPECIMENS.length);
  const mirabilia = filterSpecimensByCategory(SPECIMENS, 'mirabilia');
  assert.ok(mirabilia.length >= 3);
  assert.ok(mirabilia.every((s) => s.cat === 'mirabilia'));
});

test('searchGlossary filters case-insensitively across Polish terms and definitions', () => {
  assert.equal(searchGlossary(GLOSSARY_TERMS, '').length, GLOSSARY_TERMS.length);
  const baraniec = searchGlossary(GLOSSARY_TERMS, 'BARANIEC');
  assert.equal(baraniec.length, 1);
  assert.ok(baraniec[0].term.includes('Baraniec'));
  assert.equal(searchGlossary(GLOSSARY_TERMS, 'nieistniejace-slowo-xyz').length, 0);
});

test('wrapCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(wrapCarouselIndex(0, -1, 4), 3);
  assert.equal(wrapCarouselIndex(3, 1, 4), 0);
  assert.equal(wrapCarouselIndex(1, 2, 4), 3);
});

test('evaluateQuizRank classifies scores into 3 curatorial ranks in PL and EN', () => {
  assert.deepEqual(evaluateQuizRank(18, 20), {
    percent: 90,
    title: 'Tytuł Kuratora Wielkiej Galerii',
  });
  assert.deepEqual(evaluateQuizRank(12, 20), {
    percent: 60,
    title: 'Tytuł Znawcy Gabinetu Osobliwości',
  });
  assert.deepEqual(evaluateQuizRank(5, 20), {
    percent: 25,
    title: 'Tytuł Młodego Podróżnika (Le Curieux)',
  });
  assert.deepEqual(evaluateQuizRank(18, 20, 'en'), {
    percent: 90,
    title: 'Curator of the Grande Galerie',
  });
  assert.deepEqual(evaluateQuizRank(12, 20, 'en'), {
    percent: 60,
    title: 'Connoisseur of the Cabinet of Curiosities',
  });
  assert.deepEqual(evaluateQuizRank(5, 20, 'en'), {
    percent: 25,
    title: 'Young Traveller (Le Curieux)',
  });
});

test('comparison table row toggle and reveal-all logic', () => {
  const allIds = ['goal', 'order', 'access'];
  assert.deepEqual(toggleRowSelection([], 'goal'), ['goal']);
  assert.deepEqual(toggleRowSelection(['goal'], 'goal'), []);
  assert.deepEqual(toggleAllRows(['goal'], allIds), allIds);
  assert.deepEqual(toggleAllRows(allIds, allIds), []);
});

test('computeDemocratizationMetrics computes phase bands accurately in PL and EN', () => {
  const metrics = computeDemocratizationMetrics(TIMELINE_EVENTS);
  assert.equal(metrics.length, TIMELINE_EVENTS.length);
  assert.equal(metrics[0].phase, 'Elitarny skarbiec');
  assert.equal(metrics[4].phase, 'Przejście ku nauce');
  assert.equal(metrics[4].spanStart, 42);
  assert.equal(metrics[4].spanWidth, 32);
  assert.equal(metrics[7].phase, 'Muzeum publiczne');
  assert.equal(metrics[7].access, 98);

  const enContent = getMuseumContent('en');
  const enMetrics = computeDemocratizationMetrics(enContent.timelineEvents, 'en');
  assert.equal(enMetrics[0].phase, 'Elite treasury');
  assert.equal(enMetrics[4].phase, 'Shift to science');
  assert.equal(enMetrics[7].phase, 'Public museum');
});

test('English localization covers every artwork and maintains 100% dataset parity with Polish', () => {
  const plKeys = Object.keys(ARTWORKS);
  for (const key of plKeys) {
    assert.ok(ARTWORKS_EN[key], `Missing English artwork translation for ${key}`);
    const enArt = getLocalizedArtwork(key, 'en');
    assert.ok(enArt, `Expected localized artwork for ${key}`);
    assert.ok(enArt.title.length > 0 && enArt.desc.length > 0 && enArt.source.length > 0);
  }

  const pl = getMuseumContent('pl');
  const en = getMuseumContent('en');

  assert.equal(en.kpiSlides.length, pl.kpiSlides.length);
  assert.equal(en.paradigmStages.length, pl.paradigmStages.length);
  assert.equal(en.earlyCabinets.length, pl.earlyCabinets.length);
  assert.equal(en.timelineEvents.length, pl.timelineEvents.length);
  assert.equal(en.curiosityDossiers.length, pl.curiosityDossiers.length);
  assert.equal(en.commonCabinetElements.length, pl.commonCabinetElements.length);
  assert.equal(en.specimens.length, pl.specimens.length);
  assert.equal(en.comparisonRows.length, pl.comparisonRows.length);
  assert.equal(en.nationalModels.length, pl.nationalModels.length);
  assert.equal(en.archivePlates.length, pl.archivePlates.length);
  assert.equal(en.glossaryTerms.length, pl.glossaryTerms.length);
  assert.equal(en.quizQuestions.length, pl.quizQuestions.length);

  for (let i = 0; i < pl.quizQuestions.length; i++) {
    assert.equal(
      en.quizQuestions[i].correct,
      pl.quizQuestions[i].correct,
      `Quiz question #${i + 1} correct index mismatch`
    );
    assert.equal(
      en.quizQuestions[i].options.length,
      pl.quizQuestions[i].options.length,
      `Quiz question #${i + 1} options length mismatch`
    );
  }
});

test('computeChartPoints projects timeline values inside SVG plot bounds', () => {
  const pts = computeChartPoints(TIMELINE_EVENTS, 540, 210);
  assert.equal(pts.length, TIMELINE_EVENTS.length);
  assert.equal(pts[0].x, 40);
  assert.equal(pts[pts.length - 1].x, 516);
});

test('plica_polonica uses the Central Medical Library in Warsaw Wikimedia photograph', () => {
  assert.equal(
    ARTWORKS.plica_polonica.wikimediaFile,
    'Ko%C5%82tun_G%C5%82%C3%B3wna_Biblioteka_Lekarska_w_Warszawie_2022.jpg'
  );
  assert.ok(ARTWORKS.plica_polonica.source.includes('Adrian Grycuk'));
  assert.ok(ARTWORKS_EN.plica_polonica.source.includes('Adrian Grycuk'));
});

test('global site search indexes all sections and matches Polish & English queries accent-insensitively', () => {
  assert.equal(normalizeSearchText('Kołtun z Puław'), 'koltun z pulaw');

  const plIndex = buildSiteSearchIndex('pl');
  assert.ok(plIndex.length >= 55);

  const koltunHits = searchSiteEntries(plIndex, 'koltun');
  assert.ok(koltunHits.length >= 1);
  assert.equal(koltunHits[0].target.sectionId, 'kurioza');
  assert.equal(koltunHits[0].target.dossierId, 'ambras-curiosities');
  assert.equal(koltunHits[0].target.exhibitIdx, 2);

  const crocodileHits = searchSiteEntries(plIndex, 'krokodyl');
  assert.ok(crocodileHits.some((h) => h.target.sectionId === 'kurioza'));

  const semiophorePl = searchSiteEntries(plIndex, 'semiofor');
  assert.ok(semiophorePl.some((h) => h.target.sectionId === 'studium'));

  const enIndex = buildSiteSearchIndex('en');
  assert.equal(enIndex.length, plIndex.length);
  const plaitHits = searchSiteEntries(enIndex, 'polish plait');
  assert.ok(plaitHits.length >= 1);
  assert.equal(plaitHits[0].target.dossierId, 'ambras-curiosities');
  assert.equal(plaitHits[0].target.exhibitIdx, 2);

  const peterPlHits = searchSiteEntries(plIndex, 'okowity');
  const peterDossierHit = peterPlHits.find(
    (h) => h.target.dossierId === 'peter-macabre'
  );
  assert.ok(peterDossierHit);
  assert.equal(peterDossierHit.artworkId, undefined);
});

test('vertical section navigation steps cleanly between sections and respects top/bottom bounds', () => {
  const offsets = [0, 800, 1800, 3000, 4400];
  const vh = 900;
  const docH = 5600; // maxScroll = 4700

  assert.equal(computeVerticalNavStep('up', 0, vh, docH, offsets), null);
  assert.equal(computeVerticalNavStep('down', 0, vh, docH, offsets), 800);
  assert.equal(computeVerticalNavStep('down', 800, vh, docH, offsets), 1800);
  assert.equal(computeVerticalNavStep('down', 4400, vh, docH, offsets), 4700);
  assert.equal(computeVerticalNavStep('down', 4700, vh, docH, offsets), null);

  assert.equal(computeVerticalNavStep('up', 4700, vh, docH, offsets), 4400);
  assert.equal(computeVerticalNavStep('up', 1800, vh, docH, offsets), 800);
  assert.equal(computeVerticalNavStep('up', 800, vh, docH, offsets), 0);

  assert.equal(getActiveSectionIndex(0, offsets), 0);
  assert.equal(getActiveSectionIndex(750, offsets), 1);
  assert.equal(getActiveSectionIndex(2950, offsets), 3);
  assert.equal(getActiveSectionIndex(4500, offsets), 4);
});

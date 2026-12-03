import type { Language } from '../context/LanguageContext';
import type { SpecimenCategory } from '../data/museumData';
import { getMuseumContent } from '../data/museumDataEn';
import { getLocalizedArtwork } from '../data/artworksEn';
import { UI_COPY } from '../data/uiCopy';

export interface SearchNavigationTarget {
  sectionId:
    | 'paradygmat'
    | 'os-czasu'
    | 'kurioza'
    | 'kunstkamera'
    | 'ewolucja'
    | 'galeria'
    | 'studium';
  stageId?: string;
  cabinetId?: string;
  timelineEventId?: string;
  dossierId?: string;
  exhibitIdx?: number;
  commonElementAnchor?: string;
  specimenCategory?: SpecimenCategory;
  specimenId?: string;
  comparisonRowId?: string;
  nationalModelAnchor?: string;
  galleryArtworkId?: string;
  glossaryQuery?: string;
}

export interface SiteSearchEntry {
  id: string;
  title: string;
  subtitle: string;
  snippet: string;
  sectionLabel: string;
  keywords: string;
  artworkId?: string;
  target: SearchNavigationTarget;
}

/**
 * Normalizes Polish/European diacritics and casing so queries such as
 * "koltun", "Pulawy", or "baraniec" match seamlessly.
 */
export function normalizeSearchText(value: string): string {
  return value
    .toLowerCase()
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function buildSiteSearchIndex(lang: Language): SiteSearchEntry[] {
  const content = getMuseumContent(lang);
  const labels = UI_COPY[lang].search.sectionLabels;
  const entries: SiteSearchEntry[] = [];

  for (const stage of content.paradigmStages) {
    const art = getLocalizedArtwork(stage.artworkId, lang);
    entries.push({
      id: `stage-${stage.id}`,
      title: stage.title,
      subtitle: `${stage.step} · ${stage.period}`,
      snippet: stage.subtitle,
      sectionLabel: labels.paradigm,
      keywords: `${stage.thesis} ${stage.keyFigures} ${stage.classification} ${stage.shift} ${art?.title ?? ''}`,
      artworkId: stage.artworkId,
      target: { sectionId: 'paradygmat', stageId: stage.id },
    });
  }

  for (const cab of content.earlyCabinets) {
    const art = getLocalizedArtwork(cab.artworkId, lang);
    entries.push({
      id: `cabinet-${cab.id}`,
      title: cab.creator,
      subtitle: `${cab.year} · ${cab.location}`,
      snippet: cab.summary,
      sectionLabel: labels.earlyCabinets,
      keywords: `${cab.role} ${cab.summary} ${art?.title ?? ''}`,
      artworkId: cab.artworkId,
      target: { sectionId: 'paradygmat', cabinetId: cab.id },
    });
  }

  for (const ev of content.timelineEvents) {
    const art = getLocalizedArtwork(ev.artworkId, lang);
    entries.push({
      id: `timeline-${ev.id}`,
      title: ev.title,
      subtitle: `${ev.year} · ${ev.place}`,
      snippet: ev.summary,
      sectionLabel: labels.timeline,
      keywords: `${ev.year} ${ev.place} ${ev.summary} ${art?.title ?? ''}`,
      artworkId: ev.artworkId,
      target: { sectionId: 'os-czasu', timelineEventId: ev.id },
    });
  }

  for (const dossier of content.curiosityDossiers) {
    const dossierArt = dossier.artworkId
      ? getLocalizedArtwork(dossier.artworkId, lang)
      : undefined;
    entries.push({
      id: `dossier-${dossier.id}`,
      title: dossier.title,
      subtitle: `${dossier.collector} · ${dossier.location}`,
      snippet: dossier.lead,
      sectionLabel: labels.curiosityDossier,
      keywords: `${dossier.period} ${dossier.highlightNote} ${dossierArt?.title ?? ''}`,
      artworkId: dossier.artworkId,
      target: { sectionId: 'kurioza', dossierId: dossier.id },
    });

    dossier.exhibits.forEach((ex, idx) => {
      const exArt = ex.artworkId
        ? getLocalizedArtwork(ex.artworkId, lang)
        : undefined;
      entries.push({
        id: `exhibit-${dossier.id}-${idx}`,
        title: ex.title,
        subtitle: `${dossier.title} · ${dossier.location}`,
        snippet: ex.detail,
        sectionLabel: labels.curiosityExhibit,
        keywords: `${ex.detail} ${ex.statusNote ?? ''} ${exArt?.title ?? ''} ${exArt?.desc ?? ''} ${exArt?.source ?? ''}`,
        artworkId: ex.artworkId,
        target: {
          sectionId: 'kurioza',
          dossierId: dossier.id,
          exhibitIdx: idx,
        },
      });
    });
  }

  for (const elem of content.commonCabinetElements) {
    const art = getLocalizedArtwork(elem.artworkId, lang);
    entries.push({
      id: `common-${elem.artworkId}`,
      title: elem.title,
      subtitle: `${elem.provenance}`,
      snippet: elem.note,
      sectionLabel: labels.commonElement,
      keywords: `${elem.note} ${elem.provenance} ${elem.collection} ${art?.title ?? ''} ${art?.desc ?? ''}`,
      artworkId: elem.artworkId,
      target: {
        sectionId: 'kurioza',
        commonElementAnchor: `common-${elem.artworkId}`,
      },
    });
  }

  for (const sp of content.specimens) {
    const art = getLocalizedArtwork(sp.artworkId, lang);
    entries.push({
      id: `specimen-${sp.id}`,
      title: sp.title,
      subtitle: `${sp.catLabel} · ${sp.origin}`,
      snippet: sp.myth,
      sectionLabel: labels.specimen,
      keywords: `${sp.catLabel} ${sp.origin} ${sp.myth} ${sp.science} ${art?.title ?? ''} ${art?.desc ?? ''}`,
      artworkId: sp.artworkId,
      target: {
        sectionId: 'kunstkamera',
        specimenCategory: sp.cat,
        specimenId: sp.id,
      },
    });
  }

  for (const row of content.comparisonRows) {
    entries.push({
      id: `comparison-${row.id}`,
      title: row.criterion,
      subtitle: UI_COPY[lang].evolution.titleAccent,
      snippet: row.cabinet,
      sectionLabel: labels.comparison,
      keywords: `${row.cabinet} ${row.museum}`,
      target: { sectionId: 'ewolucja', comparisonRowId: row.id },
    });
  }

  for (const model of content.nationalModels) {
    const art = getLocalizedArtwork(model.artworkId, lang);
    entries.push({
      id: `model-${model.artworkId}`,
      title: model.country,
      subtitle: model.tag,
      snippet: model.desc,
      sectionLabel: labels.nationalModel,
      keywords: `${model.tag} ${model.desc} ${art?.title ?? ''}`,
      artworkId: model.artworkId,
      target: {
        sectionId: 'ewolucja',
        nationalModelAnchor: `model-${model.artworkId}`,
      },
    });
  }

  for (const plate of content.archivePlates) {
    const art = getLocalizedArtwork(plate.artworkId, lang);
    if (!art) continue;
    entries.push({
      id: `gallery-${plate.artworkId}`,
      title: art.title,
      subtitle: `${plate.slideTag} · ${art.source}`,
      snippet: plate.shortNote,
      sectionLabel: labels.gallery,
      keywords: `${art.meta} ${art.desc} ${art.source} ${plate.shortNote}`,
      artworkId: plate.artworkId,
      target: { sectionId: 'galeria', galleryArtworkId: plate.artworkId },
    });
  }

  content.glossaryTerms.forEach((term, idx) => {
    entries.push({
      id: `glossary-${idx}`,
      title: term.term,
      subtitle: UI_COPY[lang].study.glossaryTitle,
      snippet: term.def,
      sectionLabel: labels.glossary,
      keywords: `${term.term} ${term.def}`,
      target: { sectionId: 'studium', glossaryQuery: term.term.split('(')[0].trim() },
    });
  });

  return entries;
}

export function searchSiteEntries(
  entries: SiteSearchEntry[],
  rawQuery: string,
  limit = 10
): SiteSearchEntry[] {
  const normalized = normalizeSearchText(rawQuery);
  if (!normalized) return [];

  const tokens = normalized.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  const scored: { entry: SiteSearchEntry; score: number }[] = [];

  for (const entry of entries) {
    const normTitle = normalizeSearchText(entry.title);
    const normSubtitle = normalizeSearchText(entry.subtitle);
    const normSection = normalizeSearchText(entry.sectionLabel);
    const normRest = normalizeSearchText(`${entry.snippet} ${entry.keywords}`);
    const fullHaystack = `${normTitle} ${normSubtitle} ${normSection} ${normRest}`;

    const allTokensMatch = tokens.every((tok) => fullHaystack.includes(tok));
    if (!allTokensMatch) continue;

    let score = 0;
    if (normTitle === normalized) {
      score += 140;
    } else if (normTitle.startsWith(normalized)) {
      score += 95;
    } else if (normTitle.includes(normalized)) {
      score += 65;
    }

    for (const tok of tokens) {
      if (normTitle.includes(tok)) score += 28;
      else if (normSubtitle.includes(tok) || normSection.includes(tok))
        score += 14;
      else score += 6;
    }

    scored.push({ entry, score });
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.entry);
}

import type {
  EraFilter,
  GlossaryTerm,
  Specimen,
  SpecimenCategory,
  TimelineEvent,
} from '../data/museumData';

export function filterTimelineByEra(
  events: TimelineEvent[],
  era: EraFilter
): TimelineEvent[] {
  if (era === 'all') return events;
  return events.filter((ev) => ev.era === era);
}

export function resolveActiveTimelineId(
  filteredEvents: TimelineEvent[],
  currentId: string
): string {
  if (filteredEvents.length === 0) return '';
  if (filteredEvents.some((ev) => ev.id === currentId)) {
    return currentId;
  }
  return filteredEvents[0].id;
}

export function filterSpecimensByCategory(
  specimens: Specimen[],
  category: SpecimenCategory
): Specimen[] {
  if (category === 'all') return specimens;
  return specimens.filter((sp) => sp.cat === category);
}

export function searchGlossary(
  terms: GlossaryTerm[],
  query: string
): GlossaryTerm[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return terms;
  return terms.filter(
    (item) =>
      item.term.toLowerCase().includes(normalized) ||
      item.def.toLowerCase().includes(normalized)
  );
}

export function wrapCarouselIndex(
  current: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export interface QuizRankResult {
  percent: number;
  title: string;
}

export function evaluateQuizRank(
  score: number,
  total: number,
  lang: 'pl' | 'en' = 'pl'
): QuizRankResult {
  const titles =
    lang === 'en'
      ? {
          high: 'Curator of the Grande Galerie',
          mid: 'Connoisseur of the Cabinet of Curiosities',
          low: 'Young Traveller (Le Curieux)',
        }
      : {
          high: 'Tytuł Kuratora Wielkiej Galerii',
          mid: 'Tytuł Znawcy Gabinetu Osobliwości',
          low: 'Tytuł Młodego Podróżnika (Le Curieux)',
        };

  if (total <= 0) {
    return { percent: 0, title: titles.low };
  }
  const clamped = Math.max(0, Math.min(score, total));
  const percent = Math.round((clamped / total) * 100);
  if (percent >= 85) {
    return { percent, title: titles.high };
  }
  if (percent >= 50) {
    return { percent, title: titles.mid };
  }
  return { percent, title: titles.low };
}

export function toggleRowSelection(
  currentIds: string[],
  rowId: string
): string[] {
  if (currentIds.includes(rowId)) {
    return currentIds.filter((id) => id !== rowId);
  }
  return [...currentIds, rowId];
}

export function toggleAllRows(
  currentIds: string[],
  allIds: string[]
): string[] {
  const allOpen =
    allIds.length > 0 && allIds.every((id) => currentIds.includes(id));
  return allOpen ? [] : [...allIds];
}

export interface DemocratizationRowMetric {
  id: string;
  label: string;
  title: string;
  access: number;
  science: number;
  spanStart: number;
  spanWidth: number;
  gap: number;
  phase:
    | 'Elitarny skarbiec'
    | 'Przejście ku nauce'
    | 'Muzeum publiczne'
    | 'Elite treasury'
    | 'Shift to science'
    | 'Public museum';
}

export function computeDemocratizationMetrics(
  events: TimelineEvent[],
  lang: 'pl' | 'en' = 'pl'
): DemocratizationRowMetric[] {
  return events.map((ev) => {
    const spanStart = Math.min(ev.access, ev.science);
    const spanEnd = Math.max(ev.access, ev.science);
    const phase: DemocratizationRowMetric['phase'] =
      lang === 'en'
        ? ev.access <= 30
          ? 'Elite treasury'
          : ev.access <= 70
            ? 'Shift to science'
            : 'Public museum'
        : ev.access <= 30
          ? 'Elitarny skarbiec'
          : ev.access <= 70
            ? 'Przejście ku nauce'
            : 'Muzeum publiczne';
    return {
      id: ev.id,
      label: ev.chartLabel,
      title: ev.title,
      access: ev.access,
      science: ev.science,
      spanStart,
      spanWidth: spanEnd - spanStart,
      gap: ev.access - ev.science,
      phase,
    };
  });
}

export interface ChartPointCoord {
  id: string;
  label: string;
  x: number;
  yAccess: number;
  yScience: number;
}

export function computeChartPoints(
  events: TimelineEvent[],
  width: number,
  height: number,
  padding = { left: 40, right: 24, top: 18, bottom: 34 }
): ChartPointCoord[] {
  if (events.length === 0) return [];
  const plotW = width - padding.left - padding.right;
  const plotH = height - padding.top - padding.bottom;
  const stepX = events.length > 1 ? plotW / (events.length - 1) : 0;

  return events.map((ev, index) => {
    const x = Number((padding.left + index * stepX).toFixed(1));
    const yAccess = Number(
      (padding.top + plotH - (ev.access / 100) * plotH).toFixed(1)
    );
    const yScience = Number(
      (padding.top + plotH - (ev.science / 100) * plotH).toFixed(1)
    );
    return {
      id: ev.id,
      label: ev.chartLabel,
      x,
      yAccess,
      yScience,
    };
  });
}

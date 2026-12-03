export const PAGE_SECTION_IDS = [
  'top',
  'paradygmat',
  'os-czasu',
  'kurioza',
  'kunstkamera',
  'ewolucja',
  'galeria',
  'studium',
] as const;

export type PageSectionId = (typeof PAGE_SECTION_IDS)[number];

/**
 * Computes the next vertical scroll position when stepping section-by-section
 * with the floating Up / Down navigation arrows.
 * Returns null if the user is already at the boundary in the requested direction.
 */
export function computeVerticalNavStep(
  direction: 'up' | 'down',
  scrollY: number,
  viewportHeight: number,
  docHeight: number,
  sectionOffsets: number[],
  tolerance = 90
): number | null {
  const maxScroll = Math.max(0, docHeight - viewportHeight);
  const clampedY = Math.max(0, Math.min(scrollY, maxScroll));
  const sortedOffsets = [...sectionOffsets]
    .map((y) => Math.max(0, Math.min(Math.round(y), maxScroll)))
    .sort((a, b) => a - b);

  if (direction === 'down') {
    if (clampedY >= maxScroll - 24) return null;
    const nextOffset = sortedOffsets.find((y) => y > clampedY + tolerance);
    return nextOffset !== undefined ? nextOffset : maxScroll;
  }

  if (clampedY <= 24) return null;
  for (let i = sortedOffsets.length - 1; i >= 0; i--) {
    if (sortedOffsets[i] < clampedY - tolerance) {
      return sortedOffsets[i];
    }
  }
  return 0;
}

/**
 * Returns the 0-based index of the active section for the floating indicator.
 */
export function getActiveSectionIndex(
  scrollY: number,
  sectionOffsets: number[],
  tolerance = 140
): number {
  if (sectionOffsets.length === 0) return 0;
  let active = 0;
  for (let i = 0; i < sectionOffsets.length; i++) {
    if (scrollY + tolerance >= sectionOffsets[i]) {
      active = i;
    }
  }
  return active;
}

export interface SectionMetric {
  id: string;
  top: number;
}

export interface ResolveActiveSectionOptions {
  sectionIds: string[];
  metrics: SectionMetric[];
  scrollY: number;
  viewportHeight: number;
  documentHeight: number;
  activationOffset?: number;
}

export function normalizeSectionId(href: string): string {
  return href.startsWith('#') ? href.slice(1) : href;
}

export function resolveActiveSection({
  sectionIds,
  metrics,
  scrollY,
  viewportHeight,
  documentHeight,
  activationOffset = 140,
}: ResolveActiveSectionOptions): string {
  const fallback = sectionIds[0] ?? 'home';
  if (sectionIds.length === 0 || metrics.length === 0) {
    return fallback;
  }

  const metricMap = new Map<string, number>();
  for (const metric of metrics) {
    metricMap.set(metric.id, metric.top);
  }

  const ordered = sectionIds
    .filter((id) => metricMap.has(id))
    .map((id) => ({ id, top: metricMap.get(id) as number }))
    .sort((a, b) => a.top - b.top);

  if (ordered.length === 0) {
    return fallback;
  }

  if (scrollY <= 0) {
    return ordered[0].id;
  }

  const atBottom = scrollY + viewportHeight >= documentHeight - 4;
  if (atBottom) {
    return ordered[ordered.length - 1].id;
  }

  const marker = scrollY + activationOffset;
  let active = ordered[0].id;

  for (const section of ordered) {
    if (section.top <= marker) {
      active = section.id;
    } else {
      break;
    }
  }

  return active;
}

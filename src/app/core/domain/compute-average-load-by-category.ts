import type { Assignment, AverageLoadByCategory, IsoDateString } from '../models/load.models';
import { businessDaysInclusive, parseIsoDate, toUtcMidnight } from './date.utils';

export function computeAverageLoadByCategory(
  assignments: readonly Assignment[],
  startDate: IsoDateString,
  endDate: IsoDateString,
): AverageLoadByCategory[] {
  const start = parseIsoDate(startDate);
  const end = parseIsoDate(endDate);

  if (toUtcMidnight(end).getTime() < toUtcMidnight(start).getTime()) {
    throw new Error('Période invalide: endDate < startDate');
  }

  const acc = new Map<string, { etpDays: number; days: number }>();

  for (const a of assignments) {
    const aStart = parseIsoDate(a.dateStart);
    const aEnd = parseIsoDate(a.dateEnd);

    const effectiveStart = aStart > start ? aStart : start;
    const effectiveEnd = aEnd < end ? aEnd : end;

    if (toUtcMidnight(effectiveEnd).getTime() < toUtcMidnight(effectiveStart).getTime()) {
      continue;
    }

    const days = businessDaysInclusive(effectiveStart, effectiveEnd);
    const current = acc.get(a.categoryId) ?? { etpDays: 0, days: 0 };
    current.etpDays += days * a.etp;
    current.days += days;
    acc.set(a.categoryId, current);
  }

  return [...acc.entries()].map(([categoryId, data]) => ({
    categoryId,
    averageLoad: data.days === 0 ? 0 : data.etpDays / data.days,
  }));
}


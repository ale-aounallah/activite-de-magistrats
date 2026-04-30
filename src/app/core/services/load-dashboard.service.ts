import { Injectable } from '@angular/core';

import { ASSIGNMENTS, CATEGORIES, MAGISTRATES } from '../data/mock-data';
import { computeAverageLoadByCategory } from '../domain/compute-average-load-by-category';
import {
  addDaysUtc,
  businessDaysInclusive,
  maxDate,
  minDate,
  parseIsoDate,
  toIsoDateOnly,
  toUtcMidnight,
} from '../domain/date.utils';
import type { Assignment, Category, Magistrate, Period } from '../models/load.models';

export interface DashboardStats {
  assignmentsCount: number;
  magistratesCount: number;
  categoriesCount: number;
  /** Moyenne ETP/jour ouvrable ; `null` si la période ne contient aucun jour ouvrable (non applicable). */
  globalAverageLoad: number | null;
  polyvalentCount: number;
}

export interface AssignmentRow {
  magistrateId: string;
  magistrate: Magistrate;
  category: Category;
  contentieux: string;
  periodLabel: string;
  businessDays: number;
  etp: number;
  allocatedPeakEtp: number;
  totalEtpForMagistrate: number;
  isOverAllocated: boolean;
  assignment: Assignment;
}

export interface CategoryLoadRow {
  category: Category;
  averageLoad: number;
  magistrates: Magistrate[];
}

export interface DashboardResult {
  stats: DashboardStats;
  assignments: AssignmentRow[];
  loadsByCategory: CategoryLoadRow[];
}

function formatPeriod(startIso: string, endIso: string): string {
  const [ys, ms, ds] = startIso.split('-');
  const [ye, me, de] = endIso.split('-');
  return `${ds}/${ms}/${ys} → ${de}/${me}/${ye}`;
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

function startOfDayUtc(d: Date): Date {
  return toUtcMidnight(d);
}

/**
 * Total ETP sur une période = pic d'allocation simultanée (max concurrent),
 * pour respecter la contrainte "ne pas dépasser 1.0 sur la même période".
 */
function maxConcurrentEtp(
  assignments: readonly Assignment[],
  period: Period | null,
): Map<string, number> {
  const result = new Map<string, number>();

  const byMag = new Map<string, Assignment[]>();
  for (const a of assignments) {
    const arr = byMag.get(a.magistrateId) ?? [];
    arr.push(a);
    byMag.set(a.magistrateId, arr);
  }

  for (const [magistrateId, items] of byMag.entries()) {
    const events = new Map<number, number>(); // day(ms) -> delta etp

    for (const a of items) {
      const aStart = startOfDayUtc(parseIsoDate(a.dateStart));
      const aEnd = startOfDayUtc(parseIsoDate(a.dateEnd));

      const effectiveStart = period ? startOfDayUtc(maxDate(aStart, period.start)) : aStart;
      const effectiveEnd = period ? startOfDayUtc(minDate(aEnd, period.end)) : aEnd;

      if (effectiveEnd.getTime() < effectiveStart.getTime()) continue;

      // inclusif: +etp au start, -etp le lendemain du end
      const startKey = effectiveStart.getTime();
      const endKey = addDaysUtc(effectiveEnd, 1).getTime();

      events.set(startKey, (events.get(startKey) ?? 0) + a.etp);
      events.set(endKey, (events.get(endKey) ?? 0) - a.etp);
    }

    const timeline = [...events.entries()].sort((x, y) => x[0] - y[0]);
    let current = 0;
    let max = 0;
    for (const [, delta] of timeline) {
      current += delta;
      if (current > max) max = current;
    }

    result.set(magistrateId, round2(max));
  }

  return result;
}

@Injectable({ providedIn: 'root' })
export class LoadDashboardService {
  getMagistrates(): readonly Magistrate[] {
    return MAGISTRATES;
  }

  getCategories(): readonly Category[] {
    return CATEGORIES;
  }

  getAssignments(): readonly Assignment[] {
    return ASSIGNMENTS;
  }

  buildAssignmentRows(period: Period | null): AssignmentRow[] {
    const categoriesById = new Map(CATEGORIES.map((c) => [c.id, c] as const));
    const magistratesById = new Map(MAGISTRATES.map((m) => [m.id, m] as const));

    const selectedStart = period ? startOfDayUtc(period.start) : null;
    const selectedEnd = period ? startOfDayUtc(period.end) : null;

    const filtered = period
      ? ASSIGNMENTS.filter((a) => {
          const aStart = startOfDayUtc(parseIsoDate(a.dateStart));
          const aEnd = startOfDayUtc(parseIsoDate(a.dateEnd));
          return !(aEnd.getTime() < selectedStart!.getTime() || aStart.getTime() > selectedEnd!.getTime());
        })
      : ASSIGNMENTS;

    const peakByMagistrate = maxConcurrentEtp(filtered, period);

    const rows = filtered.map((a) => {
      const aStart = parseIsoDate(a.dateStart);
      const aEnd = parseIsoDate(a.dateEnd);

      const effectiveStart = period ? maxDate(aStart, period.start) : aStart;
      const effectiveEnd = period ? minDate(aEnd, period.end) : aEnd;

      const peak = round2(peakByMagistrate.get(a.magistrateId) ?? 0);

      return {
        magistrateId: a.magistrateId,
        magistrate: magistratesById.get(a.magistrateId)!,
        category: categoriesById.get(a.categoryId)!,
        contentieux: a.contentieux,
        periodLabel: formatPeriod(toIsoDateOnly(effectiveStart), toIsoDateOnly(effectiveEnd)),
        businessDays: businessDaysInclusive(effectiveStart, effectiveEnd),
        etp: a.etp,
        allocatedPeakEtp: peak,
        /** Pic d’ETP simultané sur la période (même valeur que la colonne « contrainte 1 ETP »). */
        totalEtpForMagistrate: peak,
        isOverAllocated: peak > 1.0001,
        assignment: a,
      };
    });

    rows.sort((x, y) => {
      const byMag = x.magistrate.lastName.localeCompare(y.magistrate.lastName);
      if (byMag !== 0) return byMag;
      return x.category.label.localeCompare(y.category.label);
    });

    return rows;
  }

  compute(period: Period): DashboardResult {
    const startIso = toIsoDateOnly(period.start);
    const endIso = toIsoDateOnly(period.end);

    const categoriesById = new Map(CATEGORIES.map((c) => [c.id, c] as const));
    const assignmentRows = this.buildAssignmentRows(period);

    const averages = computeAverageLoadByCategory(ASSIGNMENTS, startIso, endIso);

    const magsByCategory = new Map<string, Set<string>>();
    for (const row of assignmentRows) {
      const set = magsByCategory.get(row.category.id) ?? new Set<string>();
      set.add(row.magistrateId);
      magsByCategory.set(row.category.id, set);
    }
    const magistratesById = new Map(MAGISTRATES.map((m) => [m.id, m]));

    const loadsByCategory: CategoryLoadRow[] = averages
      .map((a) => {
        const magIds = magsByCategory.get(a.categoryId) ?? new Set<string>();
        return {
          category: categoriesById.get(a.categoryId)!,
          averageLoad: round2(a.averageLoad),
          magistrates: [...magIds]
            .map((id) => magistratesById.get(id))
            .filter((m): m is Magistrate => !!m),
        };
      })
      .sort((x, y) => x.category.label.localeCompare(y.category.label));

    // Moyenne pondérée globale (jours ouvrables)
    const totalEtpDaySum = assignmentRows.reduce((sum, r) => sum + r.businessDays * r.etp, 0);
    const totalDaySum = assignmentRows.reduce((sum, r) => sum + r.businessDays, 0);
    const globalAverageLoad =
      totalDaySum === 0 ? null : round2(totalEtpDaySum / totalDaySum);

    const magistrateIds = new Set(assignmentRows.map((r) => r.magistrateId));
    const magistratesInPeriod = MAGISTRATES.filter((m) => magistrateIds.has(m.id));
    const polyvalentCount = magistratesInPeriod.filter((m) => m.isPolyvalent).length;

    return {
      stats: {
        assignmentsCount: assignmentRows.length,
        magistratesCount: magistratesInPeriod.length,
        categoriesCount: loadsByCategory.length,
        globalAverageLoad,
        polyvalentCount,
      },
      assignments: assignmentRows,
      loadsByCategory,
    };
  }
}


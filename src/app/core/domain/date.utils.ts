import type { IsoDateString } from '../models/load.models';

export function toUtcMidnight(d: Date): Date {
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

export function parseIsoDate(value: IsoDateString): Date {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) throw new Error(`Date invalide: "${value}"`);
  return d;
}

export function toIsoDateOnly(d: Date): IsoDateString {
  return d.toISOString().slice(0, 10);
}

export function toUtcDateOnlyFromLocal(d: Date): Date {
  return new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
}

export function maxDate(a: Date, b: Date): Date {
  return a.getTime() >= b.getTime() ? a : b;
}

export function minDate(a: Date, b: Date): Date {
  return a.getTime() <= b.getTime() ? a : b;
}

export function addDaysUtc(d: Date, days: number): Date {
  return new Date(d.getTime() + days * 24 * 60 * 60 * 1000);
}

export function businessDaysInclusive(start: Date, end: Date): number {
  let s = toUtcMidnight(start);
  const e = toUtcMidnight(end);
  if (e.getTime() < s.getTime()) return 0;

  let count = 0;
  while (s.getTime() <= e.getTime()) {
    const day = s.getUTCDay(); // 0=dim, 6=sam
    if (day !== 0 && day !== 6) count += 1;
    s = addDaysUtc(s, 1);
  }
  return count;
}


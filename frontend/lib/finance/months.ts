import type { MonthKey } from "./types";

export function toMonthKey(year: number, month: number): MonthKey {
  return `${year}-${String(month).padStart(2, "0")}`;
}

export function isMonthKey(value: string): value is MonthKey {
  return /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
}

export function parseMonthKey(key: MonthKey): { year: number; month: number } {
  const [year, month] = key.split("-").map(Number);
  return { year, month };
}

export function addMonths(key: MonthKey, count: number): MonthKey {
  const { year, month } = parseMonthKey(key);
  const index = year * 12 + (month - 1) + count;
  return toMonthKey(Math.floor(index / 12), (index % 12) + 1);
}

export function monthsBetween(from: MonthKey, to: MonthKey): number {
  const a = parseMonthKey(from);
  const b = parseMonthKey(to);
  return (b.year - a.year) * 12 + (b.month - a.month);
}

export function monthRange(from: MonthKey, to: MonthKey): MonthKey[] {
  const count = monthsBetween(from, to);
  return Array.from({ length: count + 1 }, (_, i) => addMonths(from, i));
}

/** Latest value recorded on or before `month`. */
export function valueAt(
  record: Record<MonthKey, number>,
  month: MonthKey,
): number | undefined {
  const key = Object.keys(record)
    .filter((k) => k <= month)
    .sort()
    .at(-1);
  return key === undefined ? undefined : record[key];
}

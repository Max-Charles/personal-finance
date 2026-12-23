import { parseMonthKey } from "./months";
import type { MonthKey } from "./types";

const currencyFormatters = new Map<number, Intl.NumberFormat>();

export function formatCurrency(value: number, decimals = 0): string {
  let formatter = currencyFormatters.get(decimals);
  if (!formatter) {
    formatter = new Intl.NumberFormat("en-GB", {
      style: "currency",
      currency: "GBP",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
    currencyFormatters.set(decimals, formatter);
  }
  return formatter.format(value);
}

export function formatPercent(value: number): string {
  return `${Math.round(value)}%`;
}

const monthFormatters = {
  long: new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }),
  short: new Intl.DateTimeFormat("en-GB", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }),
};

export function formatMonth(
  key: MonthKey,
  style: keyof typeof monthFormatters = "long",
): string {
  const { year, month } = parseMonthKey(key);
  return monthFormatters[style].format(new Date(Date.UTC(year, month - 1, 1)));
}

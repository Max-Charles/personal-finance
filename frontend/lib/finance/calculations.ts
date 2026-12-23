import { addMonths, parseMonthKey, valueAt } from "./months";
import type {
  AccountType,
  Category,
  CategoryGroup,
  CategoryKind,
  FinanceData,
  Mortgage,
  MonthKey,
  Period,
} from "./types";

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

// ---------------------------------------------------------------------------
// Periods

export function recordedMonths(data: FinanceData): MonthKey[] {
  return data.entries.map((entry) => entry.month).sort();
}

/** Months covered by a period, anchored to the latest recorded month. */
export function periodMonths(data: FinanceData, period: Period): MonthKey[] {
  const months = recordedMonths(data);
  const latest = months.at(-1);
  if (!latest) return [];

  switch (period) {
    case "lastMonth":
      return [latest];
    case "thisYear": {
      const { year } = parseMonthKey(latest);
      return months.filter((month) => parseMonthKey(month).year === year);
    }
    case "allTime":
      return months;
  }
}

// ---------------------------------------------------------------------------
// Income, expenses, savings and investments

export type KindTotals = Record<CategoryKind, number>;

export interface PeriodSummary {
  months: MonthKey[];
  totals: KindTotals;
  averages: KindTotals;
  leftOver: number;
  averageLeftOver: number;
  /** Monthly expense targets plus a twelfth of yearly targets, per month. */
  expenseTarget: number;
}

function emptyTotals(): KindTotals {
  return { income: 0, expense: 0, saving: 0, investment: 0 };
}

function leftOverOf(totals: KindTotals): number {
  return totals.income - totals.expense - totals.saving - totals.investment;
}

export function monthlyExpenseTarget(categories: Category[]): number {
  return sum(
    categories
      .filter((c) => c.kind === "expense" && !c.archived)
      .map(monthlyEquivalent),
  );
}

/** Most common kind in a group; expense when the group is empty. */
export function usualKind(
  categories: Category[],
  groupId: string,
): CategoryKind {
  const counts = new Map<CategoryKind, number>();
  for (const c of categories) {
    if (c.groupId === groupId) counts.set(c.kind, (counts.get(c.kind) ?? 0) + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "expense";
}

/** Monthly amount a category's target represents. */
export function monthlyEquivalent(category: Category): number {
  return category.cadence === "monthly" ? category.target : category.target / 12;
}

export interface MonthlyPlan {
  totals: KindTotals;
  /** Part of `totals.expense` that comes from yearly items. */
  yearlyShare: number;
  leftOver: number;
}

/** What the active targets add up to in an average month. */
export function monthlyPlan(categories: Category[]): MonthlyPlan {
  const totals = emptyTotals();
  let yearlyShare = 0;
  for (const category of categories) {
    if (category.archived) continue;
    const amount = monthlyEquivalent(category);
    totals[category.kind] += amount;
    if (category.kind === "expense" && category.cadence === "yearly") {
      yearlyShare += amount;
    }
  }
  return { totals, yearlyShare, leftOver: leftOverOf(totals) };
}

export function periodSummary(
  data: FinanceData,
  months: MonthKey[],
): PeriodSummary {
  const kindById = new Map(data.categories.map((c) => [c.id, c.kind]));
  const included = new Set(months);
  const totals = emptyTotals();

  for (const entry of data.entries) {
    if (!included.has(entry.month)) continue;
    for (const [categoryId, amount] of Object.entries(entry.amounts)) {
      const kind = kindById.get(categoryId);
      if (kind) totals[kind] += amount;
    }
  }

  const count = Math.max(months.length, 1);
  const averages = emptyTotals();
  for (const kind of Object.keys(totals) as CategoryKind[]) {
    averages[kind] = totals[kind] / count;
  }

  return {
    months,
    totals,
    averages,
    leftOver: leftOverOf(totals),
    averageLeftOver: leftOverOf(averages),
    expenseTarget: monthlyExpenseTarget(data.categories) * months.length,
  };
}

// ---------------------------------------------------------------------------
// Spending against targets

export interface BudgetLine {
  category: Category;
  actual: number;
  target: number;
  /** Positive when over target. */
  variance: number;
}

export interface BudgetGroupStatus {
  group: CategoryGroup;
  lines: BudgetLine[];
  actual: number;
  target: number;
  variance: number;
}

function actualFor(
  data: FinanceData,
  categoryId: string,
  months: Set<MonthKey>,
): number {
  return sum(
    data.entries
      .filter((entry) => months.has(entry.month))
      .map((entry) => entry.amounts[categoryId] ?? 0),
  );
}

/** Monthly expense categories compared with their targets, by group. */
export function budgetStatus(
  data: FinanceData,
  months: MonthKey[],
): BudgetGroupStatus[] {
  const included = new Set(months);

  return [...data.groups]
    .sort((a, b) => a.order - b.order)
    .map((group) => {
      const lines = data.categories
        .filter(
          (c) =>
            c.groupId === group.id &&
            c.kind === "expense" &&
            c.cadence === "monthly" &&
            !c.archived,
        )
        .map((category) => {
          const actual = actualFor(data, category.id, included);
          const target = category.target * months.length;
          return { category, actual, target, variance: actual - target };
        });
      const actual = sum(lines.map((line) => line.actual));
      const target = sum(lines.map((line) => line.target));
      return { group, lines, actual, target, variance: actual - target };
    })
    .filter((status) => status.lines.length > 0);
}

export interface YearlyItemStatus {
  category: Category;
  spent: number;
  target: number;
  /** Share of the annual target that should be set aside by now. */
  expectedToDate: number;
  remaining: number;
}

export function yearlyItemsStatus(
  data: FinanceData,
  throughMonth: MonthKey,
): YearlyItemStatus[] {
  const { year, month } = parseMonthKey(throughMonth);
  const months = new Set(
    data.entries
      .map((entry) => entry.month)
      .filter((m) => parseMonthKey(m).year === year && m <= throughMonth),
  );

  return data.categories
    .filter((c) => c.kind === "expense" && c.cadence === "yearly" && !c.archived)
    .map((category) => {
      const spent = actualFor(data, category.id, months);
      return {
        category,
        spent,
        target: category.target,
        expectedToDate: (category.target * month) / 12,
        remaining: category.target - spent,
      };
    });
}

/** Starting amounts for a new month: monthly targets, nothing for yearly items. */
export function targetAmounts(categories: Category[]): Record<string, number> {
  const amounts: Record<string, number> = {};
  for (const category of categories) {
    if (category.archived) continue;
    amounts[category.id] = category.cadence === "monthly" ? category.target : 0;
  }
  return amounts;
}

/** Spent on each yearly category earlier in the same year as `month`. */
export function yearlySpentBefore(
  data: FinanceData,
  month: MonthKey,
): Record<string, number> {
  const { year } = parseMonthKey(month);
  const earlier = new Set(
    data.entries
      .map((entry) => entry.month)
      .filter((m) => parseMonthKey(m).year === year && m < month),
  );
  const spent: Record<string, number> = {};
  for (const category of data.categories) {
    if (category.cadence === "yearly") {
      spent[category.id] = actualFor(data, category.id, earlier);
    }
  }
  return spent;
}

// ---------------------------------------------------------------------------
// Mortgage

export interface MortgageScheduleRow {
  month: MonthKey;
  payment: number;
  interest: number;
  capital: number;
  balance: number;
  overridden: boolean;
}

export function calculateMonthlyPayment(
  principal: number,
  annualRate: number,
  termMonths: number,
): number {
  const rate = annualRate / 100 / 12;
  if (rate === 0) return principal / termMonths;
  return (principal * rate) / (1 - (1 + rate) ** -termMonths);
}

/** Repayment schedule from the loan terms, with statement overrides applied. */
export function mortgageSchedule(mortgage: Mortgage): MortgageScheduleRow[] {
  const rate = mortgage.annualRate / 100 / 12;
  const rows: MortgageScheduleRow[] = [];
  let balance = mortgage.principal;

  for (let i = 0; i < mortgage.termMonths && balance > 0; i++) {
    const month = addMonths(mortgage.startMonth, i);
    const override = mortgage.overrides[month];

    if (override) {
      balance = override.balance;
      rows.push({
        month,
        payment: round2(override.interest + override.capital),
        interest: override.interest,
        capital: override.capital,
        balance,
        overridden: true,
      });
      continue;
    }

    const interest = round2(balance * rate);
    const capital = round2(
      Math.min(mortgage.monthlyPayment - interest, balance),
    );
    balance = round2(balance - capital);
    rows.push({
      month,
      payment: round2(interest + capital),
      interest,
      capital,
      balance,
      overridden: false,
    });
  }

  return rows;
}

function mortgageBalanceAt(
  mortgage: Mortgage,
  schedule: MortgageScheduleRow[],
  month: MonthKey,
): number {
  if (month < mortgage.startMonth) return mortgage.principal;
  const row = schedule.filter((r) => r.month <= month).at(-1);
  return row ? row.balance : mortgage.principal;
}

export interface MortgageSummary {
  principal: number;
  balance: number;
  totalPaid: number;
  interestPaid: number;
  capitalRepaid: number;
  percentRepaid: number;
  monthsRemaining: number;
  period: { paid: number; interest: number; capital: number };
  propertyValue: number;
  equity: number;
  equityFromRepayments: number;
  equityFromValueChange: number;
}

export function mortgageSummary(
  data: FinanceData,
  months: MonthKey[],
): MortgageSummary {
  const { mortgage, property } = data;
  const schedule = mortgageSchedule(mortgage);
  const end = months.at(-1) ?? mortgage.startMonth;
  const included = new Set(months);

  const toDate = schedule.filter((row) => row.month <= end);
  const inPeriod = schedule.filter((row) => included.has(row.month));

  const balance = mortgageBalanceAt(mortgage, schedule, end);
  const capitalRepaid = mortgage.principal - balance;
  const propertyValue = valueAt(property.values, end) ?? property.purchasePrice;

  return {
    principal: mortgage.principal,
    balance,
    totalPaid: sum(toDate.map((row) => row.payment)),
    interestPaid: sum(toDate.map((row) => row.interest)),
    capitalRepaid,
    percentRepaid: (capitalRepaid / mortgage.principal) * 100,
    monthsRemaining: schedule.length - toDate.length,
    period: {
      paid: sum(inPeriod.map((row) => row.payment)),
      interest: sum(inPeriod.map((row) => row.interest)),
      capital: sum(inPeriod.map((row) => row.capital)),
    },
    propertyValue,
    equity: propertyValue - balance,
    equityFromRepayments: property.deposit + capitalRepaid,
    equityFromValueChange: propertyValue - property.purchasePrice,
  };
}

// ---------------------------------------------------------------------------
// Net worth

export interface NetWorthBreakdown {
  month: MonthKey;
  accounts: Record<AccountType, number>;
  property: number;
  mortgage: number;
  total: number;
}

export function netWorthAt(
  data: FinanceData,
  month: MonthKey,
): NetWorthBreakdown {
  const accounts: Record<AccountType, number> = {
    cash: 0,
    savings: 0,
    premiumBonds: 0,
    investment: 0,
    pension: 0,
  };
  for (const account of data.accounts) {
    accounts[account.type] += valueAt(account.balances, month) ?? 0;
  }

  const property =
    valueAt(data.property.values, month) ?? data.property.purchasePrice;
  const mortgage = mortgageBalanceAt(
    data.mortgage,
    mortgageSchedule(data.mortgage),
    month,
  );

  return {
    month,
    accounts,
    property,
    mortgage,
    total: sum(Object.values(accounts)) + property - mortgage,
  };
}

export interface NetWorthSummary {
  current: NetWorthBreakdown;
  baselineMonth: MonthKey;
  change: number;
}

/** Net worth at the end of the period and the change across it. */
export function netWorthSummary(
  data: FinanceData,
  months: MonthKey[],
): NetWorthSummary | null {
  const first = months[0];
  const last = months.at(-1);
  if (!first || !last) return null;

  const earliest = recordedMonths(data)[0];
  const previous = addMonths(first, -1);
  const baselineMonth = previous >= earliest ? previous : first;

  const current = netWorthAt(data, last);
  const baseline = netWorthAt(data, baselineMonth);
  return { current, baselineMonth, change: current.total - baseline.total };
}

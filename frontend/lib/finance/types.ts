/** Calendar month in `YYYY-MM` form, e.g. `2026-11`. */
export type MonthKey = string;

export type CategoryKind = "income" | "expense" | "saving" | "investment";

export type Cadence = "monthly" | "yearly";

export interface CategoryGroup {
  id: string;
  name: string;
  order: number;
}

export interface Category {
  id: string;
  groupId: string;
  name: string;
  kind: CategoryKind;
  cadence: Cadence;
  /** Per month for monthly categories, per year for yearly ones. */
  target: number;
  archived?: boolean;
}

export interface MonthlyEntry {
  month: MonthKey;
  /** Actual total per category id. */
  amounts: Record<string, number>;
  note?: string;
}

export type AccountType =
  | "cash"
  | "savings"
  | "premiumBonds"
  | "investment"
  | "pension";

export interface Account {
  id: string;
  name: string;
  type: AccountType;
  /** Balance at the end of each recorded month. */
  balances: Record<MonthKey, number>;
}

export interface Property {
  name: string;
  purchasePrice: number;
  deposit: number;
  /** Estimated value, recorded whenever it changes. */
  values: Record<MonthKey, number>;
}

export interface MortgageOverride {
  interest: number;
  capital: number;
  balance: number;
}

export interface Mortgage {
  lender: string;
  principal: number;
  /** Annual interest rate as a percentage, e.g. `4.5`. */
  annualRate: number;
  termMonths: number;
  /** Month of the first payment. */
  startMonth: MonthKey;
  monthlyPayment: number;
  /** Statement figures that replace the calculated row for that month. */
  overrides: Record<MonthKey, MortgageOverride>;
}

export interface FinanceData {
  groups: CategoryGroup[];
  categories: Category[];
  entries: MonthlyEntry[];
  accounts: Account[];
  property: Property;
  mortgage: Mortgage;
}

export type Period = "lastMonth" | "thisYear" | "allTime";

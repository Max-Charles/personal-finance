import type { AccountType, Cadence, CategoryKind } from "./types";

export const KIND_LABELS: Record<CategoryKind, string> = {
  income: "Income",
  expense: "Expense",
  saving: "Saving",
  investment: "Investment",
};

export const CADENCE_LABELS: Record<Cadence, string> = {
  monthly: "Monthly",
  yearly: "Yearly",
};

export const ACCOUNT_TYPE_LABELS: Record<AccountType, string> = {
  cash: "Cash",
  savings: "Savings",
  premiumBonds: "Premium Bonds",
  investment: "Investments",
  pension: "Pensions",
};

export const ACCOUNT_TYPE_ORDER: AccountType[] = [
  "cash",
  "savings",
  "premiumBonds",
  "investment",
  "pension",
];

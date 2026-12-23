import { calculateMonthlyPayment } from "./calculations";
import { monthRange, parseMonthKey } from "./months";
import type {
  Account,
  Category,
  CategoryGroup,
  FinanceData,
  Mortgage,
  MonthKey,
  MonthlyEntry,
  Property,
} from "./types";

const MONTHS = monthRange("2025-10", "2026-11");

/** Deterministic value in [-1, 1] so mock figures vary month to month. */
function wobble(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

const mortgage: Mortgage = {
  lender: "Nationwide",
  principal: 240_000,
  annualRate: 4.5,
  termMonths: 300,
  startMonth: "2023-03",
  monthlyPayment: round2(calculateMonthlyPayment(240_000, 4.5, 300)),
  overrides: {},
};

const property: Property = {
  name: "Home",
  purchasePrice: 300_000,
  deposit: 60_000,
  values: {
    "2023-03": 300_000,
    "2025-10": 318_000,
    "2026-04": 322_000,
    "2026-10": 325_000,
  },
};

const groups: CategoryGroup[] = [
  { id: "income", name: "Income", order: 0 },
  { id: "housing", name: "Housing", order: 1 },
  { id: "bills", name: "Bills", order: 2 },
  { id: "food", name: "Food", order: 3 },
  { id: "transport", name: "Transport", order: 4 },
  { id: "lifestyle", name: "Lifestyle", order: 5 },
  { id: "annual", name: "Annual", order: 6 },
  { id: "saving", name: "Savings", order: 7 },
  { id: "investing", name: "Investments", order: 8 },
];

const categories: Category[] = [
  { id: "salary", groupId: "income", name: "Salary", kind: "income", cadence: "monthly", target: 4_100 },
  { id: "side-income", groupId: "income", name: "Side projects", kind: "income", cadence: "monthly", target: 200 },

  { id: "mortgage-payment", groupId: "housing", name: "Mortgage payment", kind: "expense", cadence: "monthly", target: mortgage.monthlyPayment },
  { id: "council-tax", groupId: "housing", name: "Council tax", kind: "expense", cadence: "monthly", target: 165 },
  { id: "home-insurance", groupId: "housing", name: "Home insurance", kind: "expense", cadence: "monthly", target: 30 },

  { id: "energy", groupId: "bills", name: "Energy", kind: "expense", cadence: "monthly", target: 140 },
  { id: "water", groupId: "bills", name: "Water", kind: "expense", cadence: "monthly", target: 40 },
  { id: "broadband", groupId: "bills", name: "Broadband", kind: "expense", cadence: "monthly", target: 35 },
  { id: "mobile", groupId: "bills", name: "Mobile", kind: "expense", cadence: "monthly", target: 20 },
  { id: "subscriptions", groupId: "bills", name: "Subscriptions", kind: "expense", cadence: "monthly", target: 45 },

  { id: "groceries", groupId: "food", name: "Groceries", kind: "expense", cadence: "monthly", target: 350 },
  { id: "eating-out", groupId: "food", name: "Eating out", kind: "expense", cadence: "monthly", target: 150 },

  { id: "fuel", groupId: "transport", name: "Fuel", kind: "expense", cadence: "monthly", target: 120 },
  { id: "car-insurance", groupId: "transport", name: "Car insurance", kind: "expense", cadence: "monthly", target: 50 },
  { id: "public-transport", groupId: "transport", name: "Public transport", kind: "expense", cadence: "monthly", target: 40 },

  { id: "gym", groupId: "lifestyle", name: "Gym", kind: "expense", cadence: "monthly", target: 35 },
  { id: "shopping", groupId: "lifestyle", name: "Shopping", kind: "expense", cadence: "monthly", target: 120 },
  { id: "entertainment", groupId: "lifestyle", name: "Entertainment", kind: "expense", cadence: "monthly", target: 80 },

  { id: "holidays", groupId: "annual", name: "Holidays", kind: "expense", cadence: "yearly", target: 3_000 },
  { id: "christmas", groupId: "annual", name: "Christmas", kind: "expense", cadence: "yearly", target: 600 },
  { id: "car-service", groupId: "annual", name: "Car service & MOT", kind: "expense", cadence: "yearly", target: 400 },
  { id: "car-tax", groupId: "annual", name: "Car tax", kind: "expense", cadence: "yearly", target: 195 },
  { id: "tv-licence", groupId: "annual", name: "TV licence", kind: "expense", cadence: "yearly", target: 175 },
  { id: "birthdays", groupId: "annual", name: "Birthdays & gifts", kind: "expense", cadence: "yearly", target: 350 },

  { id: "emergency-fund", groupId: "saving", name: "Emergency fund", kind: "saving", cadence: "monthly", target: 300 },
  { id: "premium-bonds", groupId: "saving", name: "Premium Bonds", kind: "saving", cadence: "monthly", target: 100 },

  { id: "isa", groupId: "investing", name: "Stocks & Shares ISA", kind: "investment", cadence: "monthly", target: 500 },
  { id: "pension-top-up", groupId: "investing", name: "Pension top-up", kind: "investment", cadence: "monthly", target: 150 },
];

/** How far each variable category can drift from its target. */
const VARIATION: Record<string, number> = {
  "side-income": 0.8,
  energy: 0.15,
  water: 0.1,
  subscriptions: 0.1,
  groceries: 0.18,
  "eating-out": 0.45,
  fuel: 0.25,
  "public-transport": 0.5,
  shopping: 0.6,
  entertainment: 0.5,
};

const YEARLY_SPEND: Record<MonthKey, Record<string, number>> = {
  "2025-10": { holidays: 820 },
  "2025-12": { christmas: 655 },
  "2026-02": { holidays: 460 },
  "2026-04": { "car-service": 385 },
  "2026-07": { holidays: 1_340 },
  "2026-11": { christmas: 140 },
};

const NOTES: Record<MonthKey, string> = {
  "2025-12": "Christmas presents and a big food shop.",
  "2026-07": "Summer holiday in Portugal.",
};

function energySeason(month: MonthKey): number {
  const { month: m } = parseMonthKey(month);
  if ([11, 12, 1, 2, 3].includes(m)) return 1.4;
  if ([6, 7, 8].includes(m)) return 0.7;
  return 1;
}

const entries: MonthlyEntry[] = MONTHS.map((month, monthIndex) => {
  const amounts: Record<string, number> = {};

  categories.forEach((category, categoryIndex) => {
    if (category.cadence === "yearly") return;
    const variation = VARIATION[category.id] ?? 0;
    const season = category.id === "energy" ? energySeason(month) : 1;
    const drift = 1 + variation * wobble(monthIndex * 31 + categoryIndex);
    amounts[category.id] =
      variation === 0 ? category.target : Math.round(category.target * season * drift);
  });

  Object.assign(amounts, YEARLY_SPEND[month]);
  return { month, amounts, note: NOTES[month] };
});

function growBalances(
  start: number,
  step: (previous: number, monthIndex: number) => number,
): Record<MonthKey, number> {
  const balances: Record<MonthKey, number> = {};
  let balance = start;
  MONTHS.forEach((month, monthIndex) => {
    balance = round2(step(balance, monthIndex));
    balances[month] = balance;
  });
  return balances;
}

const accounts: Account[] = [
  {
    id: "current",
    name: "Monzo current account",
    type: "cash",
    balances: growBalances(2_400, (_, i) => 2_400 + wobble(i + 100) * 600),
  },
  {
    id: "easy-access",
    name: "Easy access saver",
    type: "savings",
    balances: growBalances(8_000, (b) => b + 300 + b * 0.0035),
  },
  {
    id: "premium-bonds",
    name: "Premium Bonds",
    type: "premiumBonds",
    balances: growBalances(5_000, (b, i) => b + 100 + (wobble(i + 200) > 0.6 ? 25 : 0)),
  },
  {
    id: "isa",
    name: "Stocks & Shares ISA",
    type: "investment",
    balances: growBalances(18_000, (b, i) => (b + 500) * (1 + 0.006 + wobble(i + 300) * 0.025)),
  },
  {
    id: "pension",
    name: "Workplace pension",
    type: "pension",
    balances: growBalances(42_000, (b, i) => (b + 650) * (1 + 0.005 + wobble(i + 400) * 0.02)),
  },
];

export const mockFinanceData: FinanceData = {
  groups,
  categories,
  entries,
  accounts,
  property,
  mortgage,
};

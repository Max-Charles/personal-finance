"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { mockFinanceData } from "@/lib/finance/mockData";
import type {
  Account,
  Category,
  CategoryGroup,
  FinanceData,
  Mortgage,
  MortgageOverride,
  MonthKey,
  MonthlyEntry,
} from "@/lib/finance/types";

type FinanceActions = {
  addGroup: (group: CategoryGroup) => void;
  updateGroup: (id: string, changes: Partial<CategoryGroup>) => void;
  addCategory: (category: Category) => void;
  updateCategory: (id: string, changes: Partial<Category>) => void;
  saveEntry: (entry: MonthlyEntry) => void;
  addAccount: (account: Account) => void;
  updateAccount: (id: string, changes: Partial<Omit<Account, "balances">>) => void;
  setAccountBalance: (accountId: string, month: MonthKey, balance: number) => void;
  setPropertyValue: (month: MonthKey, value: number) => void;
  updateMortgage: (changes: Partial<Omit<Mortgage, "overrides">>) => void;
  setMortgageOverride: (month: MonthKey, override: MortgageOverride | null) => void;
};

type FinanceContextValue = { data: FinanceData } & FinanceActions;

const FinanceContext = createContext<FinanceContextValue | null>(null);

/** Holds finance data in memory; edits reset to the mock data on refresh. */
export function FinanceProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<FinanceData>(mockFinanceData);

  const actions = useMemo<FinanceActions>(
    () => ({
      addGroup: (group) =>
        setData((d) => ({ ...d, groups: [...d.groups, group] })),

      updateGroup: (id, changes) =>
        setData((d) => ({
          ...d,
          groups: d.groups.map((g) => (g.id === id ? { ...g, ...changes } : g)),
        })),

      addCategory: (category) =>
        setData((d) => ({ ...d, categories: [...d.categories, category] })),

      updateCategory: (id, changes) =>
        setData((d) => ({
          ...d,
          categories: d.categories.map((c) =>
            c.id === id ? { ...c, ...changes } : c,
          ),
        })),

      saveEntry: (entry) =>
        setData((d) => ({
          ...d,
          entries: [
            ...d.entries.filter((e) => e.month !== entry.month),
            entry,
          ].sort((a, b) => a.month.localeCompare(b.month)),
        })),

      addAccount: (account) =>
        setData((d) => ({ ...d, accounts: [...d.accounts, account] })),

      updateAccount: (id, changes) =>
        setData((d) => ({
          ...d,
          accounts: d.accounts.map((a) =>
            a.id === id ? { ...a, ...changes } : a,
          ),
        })),

      setAccountBalance: (accountId, month, balance) =>
        setData((d) => ({
          ...d,
          accounts: d.accounts.map((a) =>
            a.id === accountId
              ? { ...a, balances: { ...a.balances, [month]: balance } }
              : a,
          ),
        })),

      setPropertyValue: (month, value) =>
        setData((d) => ({
          ...d,
          property: {
            ...d.property,
            values: { ...d.property.values, [month]: value },
          },
        })),

      updateMortgage: (changes) =>
        setData((d) => ({ ...d, mortgage: { ...d.mortgage, ...changes } })),

      setMortgageOverride: (month, override) =>
        setData((d) => {
          const overrides = { ...d.mortgage.overrides };
          if (override) overrides[month] = override;
          else delete overrides[month];
          return { ...d, mortgage: { ...d.mortgage, overrides } };
        }),
    }),
    [],
  );

  const value = useMemo(() => ({ data, ...actions }), [data, actions]);

  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}

export function useFinance() {
  const ctx = useContext(FinanceContext);
  if (!ctx) {
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return ctx;
}

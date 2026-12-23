"use client";

import { notFound, useRouter } from "next/navigation";
import { use, useMemo } from "react";
import { MonthPicker } from "@/components/molecules/MonthPicker/MonthPicker";
import { MonthlyEntryForm } from "@/components/organisms/MonthlyEntryForm/MonthlyEntryForm";
import { useFinance } from "@/components/providers/FinanceProvider";
import { MoneyTemplate } from "@/components/templates/MoneyTemplate/MoneyTemplate";
import {
  recordedMonths,
  targetAmounts,
  yearlySpentBefore,
} from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import { isMonthKey } from "@/lib/finance/months";

export default function MonthEntryPage({
  params,
}: {
  params: Promise<{ month: string }>;
}) {
  const { month } = use(params);
  const router = useRouter();
  const { data, saveEntry } = useFinance();

  const entry = data.entries.find((e) => e.month === month);
  const categories = useMemo(
    () =>
      data.categories.filter(
        (c) => !c.archived || (entry?.amounts[c.id] ?? 0) !== 0,
      ),
    [data.categories, entry],
  );
  const pickerMonths = useMemo(
    () => [...new Set([...recordedMonths(data), month])].sort(),
    [data, month],
  );

  if (!isMonthKey(month)) notFound();

  const backToList = () => router.push("/money/monthly");

  return (
    <MoneyTemplate
      title={formatMonth(month)}
      description={
        entry
          ? "Update what came in and went out"
          : "New month, pre-filled from your targets"
      }
      toolbar={
        <MonthPicker
          months={pickerMonths}
          value={month}
          onChange={(next) => router.push(`/money/monthly/${next}`)}
        />
      }
    >
      <MonthlyEntryForm
        key={month}
        groups={data.groups}
        categories={categories}
        initialAmounts={entry?.amounts ?? targetAmounts(data.categories)}
        initialNote={entry?.note}
        yearlySpentBefore={yearlySpentBefore(data, month)}
        onSave={(amounts, note) => {
          saveEntry({ month, amounts, note: note || undefined });
          backToList();
        }}
        onCancel={backToList}
      />
    </MoneyTemplate>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { AddMonthDialog } from "@/components/organisms/AddMonthDialog/AddMonthDialog";
import { MonthList } from "@/components/organisms/MonthList/MonthList";
import { useFinance } from "@/components/providers/FinanceProvider";
import { MoneyTemplate } from "@/components/templates/MoneyTemplate/MoneyTemplate";
import { periodSummary, recordedMonths } from "@/lib/finance/calculations";
import { addMonths } from "@/lib/finance/months";

export default function MonthlyPage() {
  const router = useRouter();
  const { data } = useFinance();
  const [adding, setAdding] = useState(false);

  const months = useMemo(() => recordedMonths(data), [data]);
  const rows = useMemo(
    () =>
      [...data.entries]
        .sort((a, b) => b.month.localeCompare(a.month))
        .map((entry) => ({
          month: entry.month,
          note: entry.note,
          summary: periodSummary(data, [entry.month]),
        })),
    [data],
  );

  const latest = months.at(-1);

  return (
    <MoneyTemplate
      title="Money"
      description="What came in and went out each month"
      action={
        <Button $accent onClick={() => setAdding(true)}>
          Add month
        </Button>
      }
    >
      <MonthList rows={rows} />
      {adding ? (
        <AddMonthDialog
          suggested={latest ? addMonths(latest, 1) : "2026-01"}
          existing={months}
          onSelect={(month) => router.push(`/money/monthly/${month}`)}
          onClose={() => setAdding(false)}
        />
      ) : null}
    </MoneyTemplate>
  );
}

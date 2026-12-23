"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { MortgageOverrideDialog } from "@/components/organisms/MortgageOverrideDialog/MortgageOverrideDialog";
import { MortgageSchedule } from "@/components/organisms/MortgageSchedule/MortgageSchedule";
import { MortgageSummaryCard } from "@/components/organisms/MortgageSummaryCard/MortgageSummaryCard";
import { MortgageTermsCard } from "@/components/organisms/MortgageTermsCard/MortgageTermsCard";
import { MortgageTermsDialog } from "@/components/organisms/MortgageTermsDialog/MortgageTermsDialog";
import { useFinance } from "@/components/providers/FinanceProvider";
import { MoneyTemplate } from "@/components/templates/MoneyTemplate/MoneyTemplate";
import {
  mortgageSchedule,
  mortgageSummary,
  periodMonths,
  recordedMonths,
  type MortgageScheduleRow,
} from "@/lib/finance/calculations";
import { parseMonthKey } from "@/lib/finance/months";

type DialogState =
  | { type: "terms" }
  | { type: "row"; row: MortgageScheduleRow }
  | null;

export default function MortgagePage() {
  const { data, updateMortgage, setMortgageOverride } = useFinance();
  const { mortgage } = data;
  const [dialog, setDialog] = useState<DialogState>(null);
  const close = () => setDialog(null);

  const currentMonth = recordedMonths(data).at(-1) ?? mortgage.startMonth;
  const [year, setYear] = useState(() => parseMonthKey(currentMonth).year);

  const schedule = useMemo(() => mortgageSchedule(mortgage), [mortgage]);
  const summary = useMemo(
    () => mortgageSummary(data, periodMonths(data, "thisYear")),
    [data],
  );

  const calculatedRow = (row: MortgageScheduleRow) => {
    const overrides = { ...mortgage.overrides };
    delete overrides[row.month];
    return mortgageSchedule({ ...mortgage, overrides }).find(
      (r) => r.month === row.month,
    );
  };

  return (
    <MoneyTemplate
      title="Money"
      description="Your mortgage, what you've paid and the equity you've built"
      action={
        <Button $accent onClick={() => setDialog({ type: "terms" })}>
          Edit loan
        </Button>
      }
      highlights={
        <>
          <MortgageSummaryCard summary={summary} periodLabel="this year" />
          <MortgageTermsCard
            mortgage={mortgage}
            summary={summary}
            onEdit={() => setDialog({ type: "terms" })}
          />
        </>
      }
    >
      <MortgageSchedule
        rows={schedule}
        year={year}
        onYearChange={setYear}
        currentMonth={currentMonth}
        onEditRow={(row) => setDialog({ type: "row", row })}
      />

      {dialog?.type === "terms" ? (
        <MortgageTermsDialog
          mortgage={mortgage}
          onSave={(terms) => {
            updateMortgage(terms);
            close();
          }}
          onClose={close}
        />
      ) : null}

      {dialog?.type === "row" ? (
        <MortgageOverrideDialog
          row={dialog.row}
          calculated={calculatedRow(dialog.row)}
          onSave={(override) => {
            setMortgageOverride(dialog.row.month, override);
            close();
          }}
          onReset={() => {
            setMortgageOverride(dialog.row.month, null);
            close();
          }}
          onClose={close}
        />
      ) : null}
    </MoneyTemplate>
  );
}

"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { CurrencyField } from "@/components/molecules/CurrencyField/CurrencyField";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import type { MortgageScheduleRow } from "@/lib/finance/calculations";
import { formatCurrency, formatMonth } from "@/lib/finance/format";
import type { MortgageOverride } from "@/lib/finance/types";

export type MortgageOverrideDialogProps = {
  row: MortgageScheduleRow;
  /** The same month as calculated from the loan details alone. */
  calculated?: MortgageScheduleRow;
  onSave: (override: MortgageOverride) => void;
  /** Go back to the calculated figures for this month. */
  onReset: () => void;
  onClose: () => void;
};

function calculatedHint(value: number | undefined): string | undefined {
  return value === undefined
    ? undefined
    : `Calculated: ${formatCurrency(value, 2)}`;
}

export function MortgageOverrideDialog({
  row,
  calculated,
  onSave,
  onReset,
  onClose,
}: MortgageOverrideDialogProps) {
  const [interest, setInterest] = useState<number | null>(row.interest);
  const [capital, setCapital] = useState<number | null>(row.capital);
  const [balance, setBalance] = useState<number | null>(row.balance);
  const [submitted, setSubmitted] = useState(false);
  const missing = (value: number | null) =>
    submitted && (value === null || value < 0) ? "Enter an amount" : undefined;

  return (
    <Dialog
      open
      onClose={onClose}
      title={`${formatMonth(row.month)} payment`}
      onSubmit={() => {
        setSubmitted(true);
        if (
          interest === null ||
          capital === null ||
          balance === null ||
          interest < 0 ||
          capital < 0 ||
          balance < 0
        ) {
          return;
        }
        onSave({ interest, capital, balance });
      }}
      actions={
        <>
          {row.overridden ? (
            <Button onClick={onReset}>Use calculated</Button>
          ) : null}
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" $accent>
            Save
          </Button>
        </>
      }
    >
      <Text $variant="muted">
        Enter the figures from your mortgage statement. Later months are
        recalculated from the balance you enter.
      </Text>
      <CurrencyField
        label="Interest"
        value={interest}
        onChange={setInterest}
        error={missing(interest)}
        hint={calculatedHint(calculated?.interest)}
      />
      <CurrencyField
        label="Capital repaid"
        value={capital}
        onChange={setCapital}
        error={missing(capital)}
        hint={calculatedHint(calculated?.capital)}
      />
      <CurrencyField
        label="Balance after payment"
        value={balance}
        onChange={setBalance}
        error={missing(balance)}
        hint={calculatedHint(calculated?.balance)}
      />
    </Dialog>
  );
}

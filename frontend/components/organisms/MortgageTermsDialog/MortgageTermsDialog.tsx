"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { CurrencyField } from "@/components/molecules/CurrencyField/CurrencyField";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import { FormField } from "@/components/molecules/FormField/FormField";
import { calculateMonthlyPayment } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/format";
import { isMonthKey } from "@/lib/finance/months";
import type { Mortgage } from "@/lib/finance/types";

export type MortgageTerms = Omit<Mortgage, "overrides">;

export type MortgageTermsDialogProps = {
  mortgage: Mortgage;
  onSave: (terms: MortgageTerms) => void;
  onClose: () => void;
};

function toNumber(value: string): number | null {
  return value === "" ? null : Number(value);
}

export function MortgageTermsDialog({
  mortgage,
  onSave,
  onClose,
}: MortgageTermsDialogProps) {
  const lenderId = useId();
  const rateId = useId();
  const termId = useId();
  const startId = useId();

  const [lender, setLender] = useState(mortgage.lender);
  const [principal, setPrincipal] = useState<number | null>(mortgage.principal);
  const [rate, setRate] = useState<number | null>(mortgage.annualRate);
  const [termYears, setTermYears] = useState<number | null>(
    mortgage.termMonths / 12,
  );
  const [startMonth, setStartMonth] = useState(mortgage.startMonth);
  const [payment, setPayment] = useState<number | null>(mortgage.monthlyPayment);
  const [submitted, setSubmitted] = useState(false);

  const termMonths = termYears ? Math.round(termYears * 12) : 0;
  const canCalculate =
    principal !== null && principal > 0 && rate !== null && rate >= 0 && termMonths > 0;
  const calculated = canCalculate
    ? Math.round(calculateMonthlyPayment(principal, rate, termMonths) * 100) / 100
    : null;

  const validation = {
    principal: !principal || principal <= 0 ? "Enter the amount borrowed" : undefined,
    rate: rate === null || rate < 0 ? "Enter the interest rate" : undefined,
    term: termMonths <= 0 ? "Enter the term in years" : undefined,
    start: !isMonthKey(startMonth) ? "Choose the first payment month" : undefined,
    payment: !payment || payment <= 0 ? "Enter the monthly payment" : undefined,
  };
  const errors: Partial<typeof validation> = submitted ? validation : {};

  function handleSubmit() {
    setSubmitted(true);
    if (Object.values(validation).some(Boolean)) return;
    onSave({
      lender: lender.trim(),
      principal: principal!,
      annualRate: rate!,
      termMonths,
      startMonth,
      monthlyPayment: payment!,
    });
  }

  return (
    <Dialog
      open
      onClose={onClose}
      title="Loan details"
      onSubmit={handleSubmit}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" $accent>
            Save
          </Button>
        </>
      }
    >
      <FormField id={lenderId} label="Lender">
        <Input
          id={lenderId}
          value={lender}
          onChange={(event) => setLender(event.target.value)}
        />
      </FormField>
      <CurrencyField
        label="Amount borrowed"
        value={principal}
        onChange={setPrincipal}
        error={errors.principal}
      />
      <FormField id={rateId} label="Interest rate (%)" error={errors.rate}>
        <Input
          id={rateId}
          type="number"
          inputMode="decimal"
          step="0.01"
          value={rate ?? ""}
          onChange={(event) => setRate(toNumber(event.target.value))}
        />
      </FormField>
      <FormField id={termId} label="Term (years)" error={errors.term}>
        <Input
          id={termId}
          type="number"
          inputMode="numeric"
          step="1"
          value={termYears ?? ""}
          onChange={(event) => setTermYears(toNumber(event.target.value))}
        />
      </FormField>
      <FormField id={startId} label="First payment" error={errors.start}>
        <Input
          id={startId}
          type="month"
          value={startMonth}
          onChange={(event) => setStartMonth(event.target.value)}
        />
      </FormField>
      <CurrencyField
        label="Monthly payment"
        value={payment}
        onChange={setPayment}
        error={errors.payment}
        hint={
          calculated !== null
            ? `Calculated from the loan: ${formatCurrency(calculated, 2)}`
            : undefined
        }
      />
      {calculated !== null && calculated !== payment ? (
        <div>
          <Button onClick={() => setPayment(calculated)}>
            Use calculated payment
          </Button>
        </div>
      ) : null}
    </Dialog>
  );
}

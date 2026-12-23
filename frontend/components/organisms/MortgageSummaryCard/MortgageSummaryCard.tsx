"use client";

import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { ProgressBar } from "@/components/molecules/ProgressBar/ProgressBar";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import type { MortgageSummary } from "@/lib/finance/calculations";

export type MortgageSummaryCardProps = {
  summary: MortgageSummary;
  /** Names the period the "this period" figures cover, e.g. "this year". */
  periodLabel?: string;
};

export function MortgageSummaryCard({
  summary,
  periodLabel = "this period",
}: MortgageSummaryCardProps) {
  const years = Math.floor(summary.monthsRemaining / 12);
  const months = summary.monthsRemaining % 12;

  return (
    <Card>
      <Text $variant="accent">Mortgage</Text>
      <div>
        <Amount value={summary.balance} $size="xl" />
        <Text $variant="muted">
          left to pay · {years}y {months}m remaining
        </Text>
      </div>
      <ProgressBar
        value={Math.round(summary.percentRepaid)}
        label="Repaid"
      />
      <SummaryList
        items={[
          { label: "Equity", value: summary.equity },
          { label: "From deposit & repayments", value: summary.equityFromRepayments },
          { label: "From price change", value: summary.equityFromValueChange },
          { label: `Interest ${periodLabel}`, value: summary.period.interest },
          { label: `Capital ${periodLabel}`, value: summary.period.capital },
          { label: "Interest paid to date", value: summary.interestPaid },
        ]}
      />
    </Card>
  );
}

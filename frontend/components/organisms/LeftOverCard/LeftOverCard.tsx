"use client";

import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import type { PeriodSummary } from "@/lib/finance/calculations";

export type LeftOverCardProps = {
  summary: PeriodSummary;
};

export function LeftOverCard({ summary }: LeftOverCardProps) {
  const { totals, leftOver, averageLeftOver, months } = summary;

  return (
    <Card>
      <Text $variant="accent">Left over</Text>
      <div>
        <Amount value={leftOver} $size="xl" colorBySign />
        {months.length > 1 ? (
          <Text $variant="muted">
            <Amount value={averageLeftOver} $size="sm" $tone="muted" /> / month
            avg
          </Text>
        ) : null}
      </div>
      <SummaryList
        items={[
          { label: "Income", value: totals.income },
          { label: "Spent", value: -totals.expense },
          { label: "Saved", value: -totals.saving },
          { label: "Invested", value: -totals.investment },
        ]}
      />
    </Card>
  );
}

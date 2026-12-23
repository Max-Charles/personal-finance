"use client";

import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import type { MonthlyPlan } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/format";

export type BudgetPlanSummaryProps = {
  plan: MonthlyPlan;
};

export function BudgetPlanSummary({ plan }: BudgetPlanSummaryProps) {
  const { totals, yearlyShare, leftOver } = plan;

  return (
    <Card>
      <Text $variant="accent">Your plan for an average month</Text>
      <div>
        <Amount value={leftOver} $size="xl" colorBySign />
        <Text $variant="muted">
          {leftOver >= 0
            ? "left unplanned after all targets"
            : "more planned than you earn"}
        </Text>
      </div>
      <SummaryList
        items={[
          { label: "Income", value: totals.income },
          { label: "Spending", value: -totals.expense },
          { label: "Saving", value: -totals.saving },
          { label: "Investing", value: -totals.investment },
        ]}
      />
      {yearlyShare > 0 ? (
        <Text $variant="muted">
          Spending includes {formatCurrency(yearlyShare)} a month set aside for
          yearly items.
        </Text>
      ) : null}
    </Card>
  );
}

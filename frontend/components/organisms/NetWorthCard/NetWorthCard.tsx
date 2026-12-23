"use client";

import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import type { NetWorthSummary } from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";

export type NetWorthCardProps = {
  summary: NetWorthSummary;
};

export function NetWorthCard({ summary }: NetWorthCardProps) {
  const { current, change, baselineMonth } = summary;

  return (
    <Card>
      <Text $variant="accent">Net worth</Text>
      <div>
        <Amount value={current.total} $size="xl" />
        <Text $variant="muted">
          <Amount value={change} $size="sm" signed colorBySign /> since{" "}
          {formatMonth(baselineMonth, "short")}
        </Text>
      </div>
      <SummaryList
        items={[
          { label: "Cash", value: current.accounts.cash },
          { label: "Savings", value: current.accounts.savings },
          { label: "Premium Bonds", value: current.accounts.premiumBonds },
          { label: "Investments", value: current.accounts.investment },
          { label: "Pensions", value: current.accounts.pension },
          { label: "Property", value: current.property },
          { label: "Mortgage", value: -current.mortgage },
        ]}
      />
    </Card>
  );
}

"use client";

import { Badge } from "@/components/atoms/Badge/Badge";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { TargetBar } from "@/components/molecules/TargetBar/TargetBar";
import type { YearlyItemStatus } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/format";

export type YearlyItemsCardProps = {
  year: number;
  items: YearlyItemStatus[];
};

export function YearlyItemsCard({ year, items }: YearlyItemsCardProps) {
  return (
    <Card>
      <Text $variant="accent">Yearly items · {year}</Text>
      {items.length === 0 ? (
        <Text $variant="muted">No yearly items yet.</Text>
      ) : (
        items.map((item) => (
          <TargetBar
            key={item.category.id}
            label={item.category.name}
            actual={item.spent}
            target={item.target}
            marker={item.expectedToDate}
            status={
              item.remaining >= 0 ? (
                <Badge>{formatCurrency(item.remaining)} left</Badge>
              ) : (
                <Badge $tone="negative">
                  {formatCurrency(-item.remaining)} over
                </Badge>
              )
            }
          />
        ))
      )}
      <Text $variant="muted">
        The line on each bar shows how much of the year has passed.
      </Text>
    </Card>
  );
}

"use client";

import { Amount } from "@/components/atoms/Amount/Amount";
import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import { formatMonth } from "@/lib/finance/format";
import { valueAt } from "@/lib/finance/months";
import type { MonthKey, Property } from "@/lib/finance/types";

export type PropertyCardProps = {
  property: Property;
  month: MonthKey;
  onUpdateValue: () => void;
};

export function PropertyCard({
  property,
  month,
  onUpdateValue,
}: PropertyCardProps) {
  const value = valueAt(property.values, month) ?? property.purchasePrice;
  const lastValued = Object.keys(property.values)
    .filter((k) => k <= month)
    .sort()
    .at(-1);

  return (
    <Card>
      <Text $variant="accent">{property.name}</Text>
      <div>
        <Amount value={value} $size="xl" />
        <Text $variant="muted">
          {lastValued
            ? `Estimated value, last updated ${formatMonth(lastValued, "short")}`
            : "Purchase price"}
        </Text>
      </div>
      <SummaryList
        items={[
          { label: "Purchase price", value: property.purchasePrice },
          { label: "Deposit", value: property.deposit },
          {
            label: "Change since purchase",
            value: (
              <Amount
                value={value - property.purchasePrice}
                $size="sm"
                signed
                colorBySign
              />
            ),
          },
        ]}
      />
      <div>
        <Button onClick={onUpdateValue}>Update value</Button>
      </div>
    </Card>
  );
}

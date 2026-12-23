"use client";

import { Badge } from "@/components/atoms/Badge/Badge";
import { formatCurrency } from "@/lib/finance/format";

export type VarianceBadgeProps = {
  /** Actual minus target; positive means over. */
  variance: number;
  /** Differences smaller than this count as on target. */
  tolerance?: number;
};

export function VarianceBadge({ variance, tolerance = 1 }: VarianceBadgeProps) {
  if (Math.abs(variance) < tolerance) {
    return <Badge $tone="neutral">On target</Badge>;
  }
  const amount = formatCurrency(Math.abs(variance));
  return variance > 0 ? (
    <Badge $tone="negative">{amount} over</Badge>
  ) : (
    <Badge $tone="positive">{amount} under</Badge>
  );
}

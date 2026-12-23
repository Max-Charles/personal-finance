"use client";

import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { StatTile } from "@/components/molecules/StatTile/StatTile";
import { VarianceBadge } from "@/components/molecules/VarianceBadge/VarianceBadge";
import { formatPercent } from "@/lib/finance/format";
import type { PeriodSummary } from "@/lib/finance/calculations";
import { DESKTOP_NAV_BREAKPOINT_PX } from "@/lib/layout";

export type OverviewTilesProps = {
  summary: PeriodSummary;
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${({ theme }) => theme.spacing.md}px;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

function Average({ value }: { value: number }) {
  return (
    <span>
      <Amount value={value} $size="sm" $tone="muted" /> / month avg
    </span>
  );
}

export function OverviewTiles({ summary }: OverviewTilesProps) {
  const { totals, averages, expenseTarget, months } = summary;
  const multiMonth = months.length > 1;
  const shareOfIncome = (value: number) =>
    totals.income > 0 ? formatPercent((value / totals.income) * 100) : "–";

  return (
    <Grid>
      <StatTile label="Income" value={totals.income}>
        {multiMonth ? <Average value={averages.income} /> : null}
      </StatTile>

      <StatTile
        label="Expenses"
        value={totals.expense}
        badge={<VarianceBadge variance={totals.expense - expenseTarget} />}
      >
        <span>
          Target <Amount value={expenseTarget} $size="sm" $tone="muted" />
        </span>
        {multiMonth ? <Average value={averages.expense} /> : null}
      </StatTile>

      <StatTile label="Savings" value={totals.saving}>
        <span>{shareOfIncome(totals.saving)} of income</span>
        {multiMonth ? <Average value={averages.saving} /> : null}
      </StatTile>

      <StatTile label="Investments" value={totals.investment}>
        <span>{shareOfIncome(totals.investment)} of income</span>
        {multiMonth ? <Average value={averages.investment} /> : null}
      </StatTile>
    </Grid>
  );
}

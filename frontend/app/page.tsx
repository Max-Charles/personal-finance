"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SegmentedControl } from "@/components/molecules/SegmentedControl/SegmentedControl";
import { BudgetStatusList } from "@/components/organisms/BudgetStatusList/BudgetStatusList";
import { LeftOverCard } from "@/components/organisms/LeftOverCard/LeftOverCard";
import { MortgageSummaryCard } from "@/components/organisms/MortgageSummaryCard/MortgageSummaryCard";
import { NetWorthCard } from "@/components/organisms/NetWorthCard/NetWorthCard";
import { OverviewTiles } from "@/components/organisms/OverviewTiles/OverviewTiles";
import { YearlyItemsCard } from "@/components/organisms/YearlyItemsCard/YearlyItemsCard";
import { useFinance } from "@/components/providers/FinanceProvider";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate/DashboardTemplate";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";
import {
  budgetStatus,
  mortgageSummary,
  netWorthSummary,
  periodMonths,
  periodSummary,
  recordedMonths,
  yearlyItemsStatus,
} from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import { addMonths, parseMonthKey } from "@/lib/finance/months";
import type { MonthKey, Period } from "@/lib/finance/types";

const PERIOD_OPTIONS: { value: Period; label: string }[] = [
  { value: "lastMonth", label: "Last month" },
  { value: "thisYear", label: "This year" },
  { value: "allTime", label: "All time" },
];

function describePeriod(months: MonthKey[]): string {
  const first = months[0];
  const last = months.at(-1)!;
  if (months.length === 1) return formatMonth(last);
  return `${formatMonth(first, "short")} – ${formatMonth(last, "short")} · ${months.length} months`;
}

export default function OverviewPage() {
  const router = useRouter();
  const { data } = useFinance();
  const [period, setPeriod] = useState<Period>("lastMonth");

  const overview = useMemo(() => {
    const months = periodMonths(data, period);
    const last = months.at(-1);
    const netWorth = netWorthSummary(data, months);
    if (!last || !netWorth) return null;

    return {
      months,
      last,
      summary: periodSummary(data, months),
      budget: budgetStatus(data, months),
      yearly: yearlyItemsStatus(data, last),
      mortgage: mortgageSummary(data, months),
      netWorth,
    };
  }, [data, period]);

  const latest = recordedMonths(data).at(-1);
  const checkInMonth = latest ? addMonths(latest, 1) : null;
  const action = (
    <Button
      $accent
      onClick={() =>
        router.push(
          checkInMonth ? `/money/monthly/${checkInMonth}` : "/money/monthly",
        )
      }
    >
      Start check-in
    </Button>
  );

  if (!overview) {
    return (
      <PageTemplate title="Overview" action={action}>
        <Card>
          <Text $variant="muted">
            No months recorded yet. Start a check-in to add your first month.
          </Text>
        </Card>
      </PageTemplate>
    );
  }

  return (
    <DashboardTemplate
      title="Overview"
      description="Where your money is going and what you've built up"
      action={action}
      controls={
        <SegmentedControl
          aria-label="Period"
          options={PERIOD_OPTIONS}
          value={period}
          onChange={setPeriod}
        />
      }
      periodLabel={describePeriod(overview.months)}
      tiles={<OverviewTiles summary={overview.summary} />}
      highlights={
        <>
          <LeftOverCard summary={overview.summary} />
          <NetWorthCard summary={overview.netWorth} />
          <MortgageSummaryCard summary={overview.mortgage} />
        </>
      }
      main={<BudgetStatusList groups={overview.budget} />}
      aside={
        <YearlyItemsCard
          year={parseMonthKey(overview.last).year}
          items={overview.yearly}
        />
      }
    />
  );
}

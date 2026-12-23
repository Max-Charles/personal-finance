"use client";

import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import type { MortgageSummary } from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import type { Mortgage } from "@/lib/finance/types";

export type MortgageTermsCardProps = {
  mortgage: Mortgage;
  summary: MortgageSummary;
  onEdit: () => void;
};

function formatTerm(months: number): string {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  return rest ? `${years} years ${rest} months` : `${years} years`;
}

export function MortgageTermsCard({
  mortgage,
  summary,
  onEdit,
}: MortgageTermsCardProps) {
  return (
    <Card>
      <Text $variant="accent">Loan</Text>
      <SummaryList
        items={[
          { label: "Lender", value: mortgage.lender || "–" },
          { label: "Borrowed", value: mortgage.principal },
          { label: "Interest rate", value: `${mortgage.annualRate}%` },
          { label: "Term", value: formatTerm(mortgage.termMonths) },
          { label: "First payment", value: formatMonth(mortgage.startMonth, "short") },
          { label: "Monthly payment", value: mortgage.monthlyPayment },
        ]}
      />
      <Text $variant="accent">Paid so far</Text>
      <SummaryList
        items={[
          { label: "Total paid", value: summary.totalPaid },
          { label: "Interest", value: summary.interestPaid },
          { label: "Capital repaid", value: summary.capitalRepaid },
        ]}
      />
      <div>
        <Button onClick={onEdit}>Edit loan details</Button>
      </div>
    </Card>
  );
}

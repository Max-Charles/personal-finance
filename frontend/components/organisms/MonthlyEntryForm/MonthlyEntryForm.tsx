"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Badge } from "@/components/atoms/Badge/Badge";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { Text } from "@/components/atoms/Text/Text";
import { AmountInput } from "@/components/molecules/AmountInput/AmountInput";
import { Card } from "@/components/molecules/Card/Card";
import { FormField } from "@/components/molecules/FormField/FormField";
import { SummaryList } from "@/components/molecules/SummaryList/SummaryList";
import { VarianceBadge } from "@/components/molecules/VarianceBadge/VarianceBadge";
import { monthlyExpenseTarget } from "@/lib/finance/calculations";
import { formatCurrency } from "@/lib/finance/format";
import { raisedSurface } from "@/lib/theme/mixins";
import type {
  Category,
  CategoryGroup,
  CategoryKind,
} from "@/lib/finance/types";

export type MonthlyEntryFormProps = {
  groups: CategoryGroup[];
  /** Categories to show, in display order. */
  categories: Category[];
  initialAmounts: Record<string, number>;
  initialNote?: string;
  /** Spent on each yearly category earlier in the same year. */
  yearlySpentBefore: Record<string, number>;
  onSave: (amounts: Record<string, number>, note: string) => void;
  onCancel: () => void;
};

type Values = Record<string, number | null>;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg}px;
`;

const LeftOverRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Group = styled.details`
  ${raisedSurface}
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px
    ${({ theme }) => theme.spacing.lg}px;

  &[open] > summary {
    margin-bottom: ${({ theme }) => theme.spacing.sm}px;
  }
`;

const GroupSummary = styled.summary`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
  cursor: pointer;
  list-style: none;

  &::-webkit-details-marker {
    display: none;
  }

  &::before {
    content: "›";
    display: inline-block;
    width: 1rem;
    color: ${({ theme }) => theme.colors.accent};
    font-weight: 700;
    transition: transform 0.15s ease;
  }

  details[open] > &::before {
    transform: rotate(90deg);
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 4px;
    border-radius: ${({ theme }) => theme.radius.sm}px;
  }
`;

const GroupName = styled.span`
  flex: 1;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(7rem, 9rem);
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md}px;
  padding: ${({ theme }) => theme.spacing.xs}px 0;

  & + & {
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}26`};
  }
`;

const RowInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

const RowName = styled.label`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const RowHint = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Footer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

function totalsFor(categories: Category[], values: Values) {
  const totals: Record<CategoryKind, number> = {
    income: 0,
    expense: 0,
    saving: 0,
    investment: 0,
  };
  for (const category of categories) {
    totals[category.kind] += values[category.id] ?? 0;
  }
  return totals;
}

export function MonthlyEntryForm({
  groups,
  categories,
  initialAmounts,
  initialNote = "",
  yearlySpentBefore,
  onSave,
  onCancel,
}: MonthlyEntryFormProps) {
  const noteId = useId();
  const rowIdPrefix = useId();
  const [values, setValues] = useState<Values>(() =>
    Object.fromEntries(
      categories.map((c) => [c.id, initialAmounts[c.id] ?? null]),
    ),
  );
  const [note, setNote] = useState(initialNote);

  const totals = useMemo(() => totalsFor(categories, values), [categories, values]);
  const expenseTarget = monthlyExpenseTarget(categories);
  const leftOver =
    totals.income - totals.expense - totals.saving - totals.investment;

  const sortedGroups = [...groups].sort((a, b) => a.order - b.order);

  function setValue(id: string, value: number | null) {
    setValues((current) => ({ ...current, [id]: value }));
  }

  function resetToTargets() {
    setValues(
      Object.fromEntries(
        categories.map((c) => [c.id, c.cadence === "monthly" ? c.target : 0]),
      ),
    );
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const amounts: Record<string, number> = {};
    for (const [id, value] of Object.entries(values)) {
      if (value !== null) amounts[id] = value;
    }
    onSave(amounts, note.trim());
  }

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Card>
        <Text $variant="accent">This month</Text>
        <LeftOverRow>
          <Amount value={leftOver} $size="xl" colorBySign />
          <Text $variant="muted">left over</Text>
        </LeftOverRow>
        <SummaryList
          items={[
            { label: "Income", value: totals.income },
            {
              label: "Spent",
              value: (
                <>
                  <Amount value={totals.expense} $size="sm" />{" "}
                  <VarianceBadge variance={totals.expense - expenseTarget} />
                </>
              ),
            },
            { label: "Saved", value: totals.saving },
            { label: "Invested", value: totals.investment },
          ]}
        />
      </Card>

      {sortedGroups.map((group) => {
        const inGroup = categories.filter((c) => c.groupId === group.id);
        if (inGroup.length === 0) return null;

        const groupTotal = inGroup.reduce((t, c) => t + (values[c.id] ?? 0), 0);
        const monthlyExpenses = inGroup.filter(
          (c) => c.kind === "expense" && c.cadence === "monthly",
        );
        const groupVariance = monthlyExpenses.reduce(
          (t, c) => t + (values[c.id] ?? 0) - c.target,
          0,
        );

        return (
          <Group key={group.id} open>
            <GroupSummary>
              <GroupName>{group.name}</GroupName>
              <Amount value={groupTotal} $size="sm" />
              {monthlyExpenses.length > 0 ? (
                <VarianceBadge variance={groupVariance} />
              ) : null}
            </GroupSummary>

            {inGroup.map((category) => {
              const inputId = `${rowIdPrefix}-${category.id}`;
              const value = values[category.id] ?? 0;
              const spentBefore = yearlySpentBefore[category.id] ?? 0;
              const yearlyOver = spentBefore + value - category.target;

              return (
                <Row key={category.id}>
                  <RowInfo>
                    <RowName htmlFor={inputId}>{category.name}</RowName>
                    <RowHint>
                      {category.cadence === "monthly" ? (
                        <>
                          Target {formatCurrency(category.target)}
                          {category.kind === "expense" ? (
                            <VarianceBadge variance={value - category.target} />
                          ) : null}
                        </>
                      ) : (
                        <>
                          {formatCurrency(spentBefore)} of{" "}
                          {formatCurrency(category.target)} used earlier this
                          year
                          {yearlyOver > 0 ? (
                            <Badge $tone="negative">
                              {formatCurrency(yearlyOver)} over for the year
                            </Badge>
                          ) : null}
                        </>
                      )}
                    </RowHint>
                  </RowInfo>
                  <AmountInput
                    id={inputId}
                    value={values[category.id] ?? null}
                    onChange={(next) => setValue(category.id, next)}
                  />
                </Row>
              );
            })}
          </Group>
        );
      })}

      <Card>
        <FormField id={noteId} label="Note (optional)">
          <Input
            id={noteId}
            value={note}
            placeholder="Anything unusual this month?"
            onChange={(event) => setNote(event.target.value)}
          />
        </FormField>
      </Card>

      <Footer>
        <Button onClick={resetToTargets}>Reset to targets</Button>
        <Button onClick={onCancel}>Cancel</Button>
        <Button type="submit" $accent>
          Save month
        </Button>
      </Footer>
    </Form>
  );
}

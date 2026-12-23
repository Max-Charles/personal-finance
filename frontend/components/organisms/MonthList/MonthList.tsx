"use client";

import Link from "next/link";
import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { VarianceBadge } from "@/components/molecules/VarianceBadge/VarianceBadge";
import type { PeriodSummary } from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import type { MonthKey } from "@/lib/finance/types";
import { DESKTOP_NAV_BREAKPOINT_PX } from "@/lib/layout";

export type MonthListRow = {
  month: MonthKey;
  summary: PeriodSummary;
  note?: string;
};

export type MonthListProps = {
  rows: MonthListRow[];
};

const Rows = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const RowLink = styled(Link)`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px ${({ theme }) => theme.spacing.md}px;
  padding: ${({ theme }) => theme.spacing.sm}px;
  margin: 0 -${({ theme }) => theme.spacing.sm}px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
  text-decoration: none;

  &:hover {
    background: ${({ theme }) => `${theme.colors.accent}0f`};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    grid-template-columns: minmax(0, 1.4fr) repeat(4, minmax(0, 1fr)) 7rem;
  }
`;

const Item = styled.li`
  & + & {
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}26`};
  }
`;

const MonthCell = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const MonthName = styled.span`
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Note = styled.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Figure = styled.div<{ $mobile?: boolean }>`
  display: ${({ $mobile }) => ($mobile ? "flex" : "none")};
  flex-direction: column;
  align-items: flex-end;
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    display: flex;
  }
`;

const BadgeCell = styled.div`
  display: none;
  justify-content: flex-end;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    display: flex;
  }
`;

export function MonthList({ rows }: MonthListProps) {
  if (rows.length === 0) {
    return (
      <Card>
        <Text $variant="muted">
          No months recorded yet. Add a month to start tracking.
        </Text>
      </Card>
    );
  }

  return (
    <Card>
      <Rows>
        {rows.map(({ month, summary, note }) => {
          const { totals, leftOver, expenseTarget } = summary;
          return (
            <Item key={month}>
              <RowLink href={`/money/monthly/${month}`}>
                <MonthCell>
                  <MonthName>{formatMonth(month)}</MonthName>
                  {note ? <Note>{note}</Note> : null}
                </MonthCell>
                <Figure>
                  <Amount value={totals.income} $size="sm" />
                  Income
                </Figure>
                <Figure>
                  <Amount value={totals.expense} $size="sm" />
                  Spent
                </Figure>
                <Figure>
                  <Amount value={totals.saving + totals.investment} $size="sm" />
                  Saved & invested
                </Figure>
                <Figure $mobile>
                  <Amount value={leftOver} $size="sm" colorBySign />
                  Left over
                </Figure>
                <BadgeCell>
                  <VarianceBadge variance={totals.expense - expenseTarget} />
                </BadgeCell>
              </RowLink>
            </Item>
          );
        })}
      </Rows>
    </Card>
  );
}

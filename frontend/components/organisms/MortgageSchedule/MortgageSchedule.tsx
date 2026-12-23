"use client";

import { useId } from "react";
import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Badge } from "@/components/atoms/Badge/Badge";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { Label } from "@/components/atoms/Label/Label";
import { Select } from "@/components/atoms/Select/Select";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import type { MortgageScheduleRow } from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import { parseMonthKey } from "@/lib/finance/months";
import type { MonthKey } from "@/lib/finance/types";

export type MortgageScheduleProps = {
  rows: MortgageScheduleRow[];
  year: number;
  onYearChange: (year: number) => void;
  /** Latest month with recorded data; later rows are shown as upcoming. */
  currentMonth: MonthKey;
  onEditRow: (row: MortgageScheduleRow) => void;
};

const Header = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const YearPicker = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;

  select {
    width: auto;
  }
`;

const Scroll = styled.div`
  position: relative;
  overflow-x: auto;
  margin: 0 -${({ theme }) => theme.spacing.sm}px;
  padding: 0 ${({ theme }) => theme.spacing.sm}px;
`;

const Table = styled.table`
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: ${({ theme }) => theme.spacing.xs}px;
    text-align: right;
    white-space: nowrap;
  }

  th:first-child,
  td:first-child {
    text-align: left;
  }

  thead th {
    font-size: 0.75rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textSecondary};
  }

  tbody tr + tr td {
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}1f`};
  }

  tfoot td {
    border-top: 2px solid ${({ theme }) => `${theme.colors.textSecondary}40`};
    font-weight: 700;
  }
`;

const Row = styled.tr<{ $upcoming: boolean }>`
  opacity: ${({ $upcoming }) => ($upcoming ? 0.55 : 1)};
`;

export function MortgageSchedule({
  rows,
  year,
  onYearChange,
  currentMonth,
  onEditRow,
}: MortgageScheduleProps) {
  const yearSelectId = useId();
  const years = [...new Set(rows.map((r) => parseMonthKey(r.month).year))];
  const inYear = rows.filter((r) => parseMonthKey(r.month).year === year);
  const total = (key: "payment" | "interest" | "capital") =>
    inYear.reduce((sum, r) => sum + r[key], 0);

  return (
    <Card>
      <Header>
        <Text $variant="accent">Monthly breakdown</Text>
        <YearPicker>
          <Label htmlFor={yearSelectId}>Year</Label>
          <Select
            id={yearSelectId}
            value={year}
            onChange={(event) => onYearChange(Number(event.target.value))}
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </Select>
        </YearPicker>
      </Header>
      <Text $variant="muted">
        Figures are calculated from the loan details. Edit a month to replace
        it with the figures from your statement.
      </Text>

      {inYear.length === 0 ? (
        <Text $variant="muted">No payments in {year}.</Text>
      ) : (
        <Scroll>
          <Table>
            <thead>
              <tr>
                <th scope="col">Month</th>
                <th scope="col">Payment</th>
                <th scope="col">Interest</th>
                <th scope="col">Capital</th>
                <th scope="col">Balance</th>
                <th scope="col">Source</th>
                <th scope="col">
                  <span className="visually-hidden">Edit</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {inYear.map((row) => (
                <Row key={row.month} $upcoming={row.month > currentMonth}>
                  <td>{formatMonth(row.month, "short")}</td>
                  <td>
                    <Amount value={row.payment} decimals={2} $size="sm" />
                  </td>
                  <td>
                    <Amount value={row.interest} decimals={2} $size="sm" $tone="muted" />
                  </td>
                  <td>
                    <Amount value={row.capital} decimals={2} $size="sm" />
                  </td>
                  <td>
                    <Amount value={row.balance} $size="sm" />
                  </td>
                  <td>
                    {row.overridden ? (
                      <Badge $tone="accent">Statement</Badge>
                    ) : (
                      <Badge>Calculated</Badge>
                    )}
                  </td>
                  <td>
                    <IconButton
                      $size={28}
                      aria-label={`Edit ${formatMonth(row.month)}`}
                      onClick={() => onEditRow(row)}
                    >
                      ✎
                    </IconButton>
                  </td>
                </Row>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td>{year} total</td>
                <td>
                  <Amount value={total("payment")} $size="sm" />
                </td>
                <td>
                  <Amount value={total("interest")} $size="sm" />
                </td>
                <td>
                  <Amount value={total("capital")} $size="sm" />
                </td>
                <td colSpan={3} />
              </tr>
            </tfoot>
          </Table>
        </Scroll>
      )}
    </Card>
  );
}

"use client";

import { Fragment, type ReactNode } from "react";
import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";

export type SummaryListItem = {
  label: string;
  /** Numbers are shown as pounds; anything else is shown as given. */
  value: number | ReactNode;
};

export type SummaryListProps = {
  items: SummaryListItem[];
};

const List = styled.dl`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: ${({ theme }) => theme.spacing.xs}px ${({ theme }) => theme.spacing.md}px;
  margin: 0;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};

  dt,
  dd {
    margin: 0;
  }

  dd {
    text-align: right;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textPrimary};
  }
`;

export function SummaryList({ items }: SummaryListProps) {
  return (
    <List>
      {items.map(({ label, value }) => (
        <Fragment key={label}>
          <dt>{label}</dt>
          <dd>
            {typeof value === "number" ? (
              <Amount value={value} $size="sm" />
            ) : (
              value
            )}
          </dd>
        </Fragment>
      ))}
    </List>
  );
}

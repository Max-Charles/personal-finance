"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Amount, type AmountProps } from "@/components/atoms/Amount/Amount";
import { raisedSurface } from "@/lib/theme/mixins";

export type StatTileProps = {
  label: string;
  value: number;
  valueTone?: AmountProps["$tone"];
  /** Small status shown beside the label, e.g. a `Badge`. */
  badge?: ReactNode;
  /** Supporting lines under the value. */
  children?: ReactNode;
};

const Tile = styled.div`
  ${raisedSurface}
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.md}px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs}px;
  min-width: 0;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.xs}px;
  min-height: 20px;
`;

const Label = styled.span`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Details = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function StatTile({
  label,
  value,
  valueTone,
  badge,
  children,
}: StatTileProps) {
  return (
    <Tile>
      <Header>
        <Label>{label}</Label>
        {badge}
      </Header>
      <Amount value={value} $size="xl" $tone={valueTone} />
      {children ? <Details>{children}</Details> : null}
    </Tile>
  );
}

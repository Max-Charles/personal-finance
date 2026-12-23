"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { insetSurface } from "@/lib/theme/mixins";

export type TargetBarProps = {
  label: ReactNode;
  actual: number;
  target: number;
  /** Optional point on the bar, e.g. how much should be used by now. */
  marker?: number;
  /** Shown after the amounts, e.g. a `Badge`. */
  status?: ReactNode;
};

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
  min-width: 0;
`;

const Name = styled.span`
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Figures = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Track = styled.div`
  ${insetSurface}
  position: relative;
  height: 8px;
  overflow: hidden;
`;

const Fill = styled.div<{ $percent: number; $over: boolean }>`
  height: 100%;
  width: ${({ $percent }) => $percent}%;
  border-radius: inherit;
  background: ${({ theme, $over }) =>
    $over ? theme.colors.negative : theme.colors.accent};
  transition: width 0.25s ease;
`;

const Marker = styled.div<{ $percent: number }>`
  position: absolute;
  top: 0;
  bottom: 0;
  left: ${({ $percent }) => $percent}%;
  width: 2px;
  background: ${({ theme }) => theme.colors.textSecondary};
  opacity: 0.6;
`;

function percentOf(value: number, total: number): number {
  if (total <= 0) return value > 0 ? 100 : 0;
  return Math.min(100, Math.max(0, (value / total) * 100));
}

export function TargetBar({
  label,
  actual,
  target,
  marker,
  status,
}: TargetBarProps) {
  const over = actual > target;

  return (
    <Wrap>
      <Row>
        <Name>{label}</Name>
        <Figures>
          <Amount value={actual} $size="sm" />
          <span>of</span>
          <Amount value={target} $size="sm" $tone="muted" />
        </Figures>
        {status}
      </Row>
      <Track
        role="meter"
        aria-valuemin={0}
        aria-valuemax={target}
        aria-valuenow={actual}
      >
        <Fill $percent={percentOf(actual, target)} $over={over} />
        {marker !== undefined ? (
          <Marker $percent={percentOf(marker, target)} />
        ) : null}
      </Track>
    </Wrap>
  );
}

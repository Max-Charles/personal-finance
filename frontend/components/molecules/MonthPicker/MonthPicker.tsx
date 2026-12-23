"use client";

import styled from "styled-components";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { formatMonth } from "@/lib/finance/format";
import type { MonthKey } from "@/lib/finance/types";

export type MonthPickerProps = {
  /** Months that can be chosen, in ascending order. */
  months: MonthKey[];
  value: MonthKey;
  onChange: (month: MonthKey) => void;
};

const Wrap = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Current = styled.span`
  min-width: 9.5rem;
  text-align: center;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function MonthPicker({ months, value, onChange }: MonthPickerProps) {
  const index = months.indexOf(value);
  const previous = index > 0 ? months[index - 1] : undefined;
  const next = index >= 0 && index < months.length - 1 ? months[index + 1] : undefined;

  return (
    <Wrap>
      <IconButton
        aria-label="Previous month"
        $size={36}
        disabled={!previous}
        onClick={() => previous && onChange(previous)}
      >
        ‹
      </IconButton>
      <Current aria-live="polite">{formatMonth(value)}</Current>
      <IconButton
        aria-label="Next month"
        $size={36}
        disabled={!next}
        onClick={() => next && onChange(next)}
      >
        ›
      </IconButton>
    </Wrap>
  );
}

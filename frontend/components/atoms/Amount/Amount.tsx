"use client";

import styled, { css } from "styled-components";
import { formatCurrency } from "@/lib/finance/format";

type AmountSize = "sm" | "md" | "lg" | "xl";
type AmountTone = "default" | "muted" | "positive" | "negative";

export type AmountProps = {
  value: number;
  decimals?: number;
  /** Prefix positive values with `+`. */
  signed?: boolean;
  /** Colour positive values green and negative values red. */
  colorBySign?: boolean;
  $size?: AmountSize;
  $tone?: AmountTone;
  className?: string;
};

const sizeStyles = {
  sm: css`
    font-size: 0.85rem;
    font-weight: 600;
  `,
  md: css`
    font-size: 1rem;
    font-weight: 600;
  `,
  lg: css`
    font-size: 1.35rem;
    font-weight: 700;
  `,
  xl: css`
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: -0.01em;
  `,
};

const StyledAmount = styled.span<{ $size: AmountSize; $tone: AmountTone }>`
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  ${({ $size }) => sizeStyles[$size]}
  color: ${({ theme, $tone }) =>
    ({
      default: theme.colors.textPrimary,
      muted: theme.colors.textSecondary,
      positive: theme.colors.positive,
      negative: theme.colors.negative,
    })[$tone]};
`;

export function Amount({
  value,
  decimals = 0,
  signed = false,
  colorBySign = false,
  $size = "md",
  $tone = "default",
  className,
}: AmountProps) {
  const rounded = Number(value.toFixed(decimals));
  const formatted = formatCurrency(rounded, decimals);
  const tone = colorBySign && rounded !== 0
    ? rounded > 0
      ? "positive"
      : "negative"
    : $tone;

  return (
    <StyledAmount $size={$size} $tone={tone} className={className}>
      {signed && rounded > 0 ? `+${formatted}` : formatted}
    </StyledAmount>
  );
}

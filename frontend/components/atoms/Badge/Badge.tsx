"use client";

import styled, { type DefaultTheme } from "styled-components";

export type BadgeTone = "neutral" | "accent" | "positive" | "negative";

export type BadgeProps = {
  children: React.ReactNode;
  $tone?: BadgeTone;
};

function toneColor(theme: DefaultTheme, tone: BadgeTone): string {
  return {
    neutral: theme.colors.textSecondary,
    accent: theme.colors.accent,
    positive: theme.colors.positive,
    negative: theme.colors.negative,
  }[tone];
}

const StyledBadge = styled.span<{ $tone: BadgeTone }>`
  display: inline-flex;
  align-items: center;
  flex-shrink: 0;
  padding: 2px ${({ theme }) => theme.spacing.xs}px;
  border-radius: ${({ theme }) => theme.radius.pill}px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  white-space: nowrap;
  color: ${({ theme, $tone }) => toneColor(theme, $tone)};
  background: ${({ theme, $tone }) => `${toneColor(theme, $tone)}1f`};
`;

export function Badge({ children, $tone = "neutral" }: BadgeProps) {
  return <StyledBadge $tone={$tone}>{children}</StyledBadge>;
}

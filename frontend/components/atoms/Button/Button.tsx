"use client";

import styled from "styled-components";
import { pressedSurface, raisedSurface } from "@/lib/theme/mixins";

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  $accent?: boolean;
};

const StyledButton = styled.button<{ $accent?: boolean }>`
  ${raisedSurface}
  border-radius: ${({ theme }) => theme.radius.pill}px;
  box-shadow: ${({ theme }) => theme.shadows.raisedSm};
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.lg}px;
  color: ${({ theme, $accent }) =>
    $accent ? theme.colors.accent : theme.colors.textSecondary};
  transition: box-shadow 0.15s ease;

  &:active:not(:disabled) {
    ${pressedSurface}
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 3px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export function Button({
  children,
  type = "button",
  $accent,
  ...props
}: ButtonProps) {
  return (
    <StyledButton type={type} $accent={$accent} {...props}>
      {children}
    </StyledButton>
  );
}
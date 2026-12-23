"use client";

import styled from "styled-components";
import { pressedSurface, raisedSurfaceSm } from "@/lib/theme/mixins";

export type IconButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  children: React.ReactNode;
  "aria-label": string;
  $size?: number;
};

const StyledIconButton = styled.button<{ $size: number }>`
  ${raisedSurfaceSm}
  border-radius: 50%;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: ${({ $size }) => Math.round($size * 0.42)}px;
  line-height: 1;
  color: ${({ theme }) => theme.colors.accent};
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

export function IconButton({
  children,
  $size = 48,
  type = "button",
  ...props
}: IconButtonProps) {
  return (
    <StyledIconButton type={type} $size={$size} {...props}>
      {children}
    </StyledIconButton>
  );
}
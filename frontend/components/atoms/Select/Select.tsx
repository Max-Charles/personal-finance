"use client";

import styled from "styled-components";
import { insetSurface } from "@/lib/theme/mixins";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

const StyledSelect = styled.select`
  ${insetSurface}
  width: 100%;
  font-family: inherit;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.md}px;
  outline: none;
  cursor: pointer;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export function Select(props: SelectProps) {
  return <StyledSelect {...props} />;
}

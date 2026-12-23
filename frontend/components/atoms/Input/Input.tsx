"use client";

import styled from "styled-components";
import { insetSurface } from "@/lib/theme/mixins";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const StyledInput = styled.input`
  ${insetSurface}
  width: 100%;
  font-family: inherit;
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textPrimary};
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.md}px;
  outline: none;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

export function Input(props: InputProps) {
  return <StyledInput {...props} />;
}
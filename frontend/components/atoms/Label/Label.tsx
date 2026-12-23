"use client";

import styled from "styled-components";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

const StyledLabel = styled.label`
  font-size: 0.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function Label(props: LabelProps) {
  return <StyledLabel {...props} />;
}

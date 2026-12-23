"use client";

import styled from "styled-components";
import { raisedSurface } from "@/lib/theme/mixins";

export type CardProps = {
  children: React.ReactNode;
  className?: string;
};

const StyledCard = styled.div`
  ${raisedSurface}
  border-radius: ${({ theme }) => theme.radius.md}px;
  padding: ${({ theme }) => theme.spacing.lg}px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.md}px;
  min-width: 280px;
`;

export function Card({ children, className }: CardProps) {
  return <StyledCard className={className}>{children}</StyledCard>;
}
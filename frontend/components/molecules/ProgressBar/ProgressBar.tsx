"use client";

import styled from "styled-components";
import { insetSurface } from "@/lib/theme/mixins";

export type ProgressBarProps = {
  value: number;
  label?: string;
};

const Track = styled.div`
  ${insetSurface}
  height: 10px;
  overflow: hidden;
  position: relative;
`;

const Fill = styled.div<{ $value: number }>`
  height: 100%;
  width: ${({ $value }) => Math.min(100, Math.max(0, $value))}%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.accent};
  transition: width 0.25s ease;
`;

const LabelRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${({ theme }) => theme.spacing.sm}px;
  font-size: 0.75rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs}px;
  width: 100%;
`;

export function ProgressBar({ value, label }: ProgressBarProps) {
  return (
    <Wrap>
      {label ? (
        <LabelRow>
          <span>{label}</span>
          <span>{value}%</span>
        </LabelRow>
      ) : null}
      <Track>
        <Fill $value={value} />
      </Track>
    </Wrap>
  );
}
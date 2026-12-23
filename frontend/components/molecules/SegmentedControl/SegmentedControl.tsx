"use client";

import styled from "styled-components";
import { insetSurface, raisedSurfaceSm } from "@/lib/theme/mixins";

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

export type SegmentedControlProps<T extends string> = {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  "aria-label": string;
};

const Track = styled.div`
  ${insetSurface}
  display: inline-flex;
  gap: 4px;
  padding: 4px;
  max-width: 100%;
`;

const Segment = styled.button<{ $active: boolean }>`
  ${({ $active }) => ($active ? raisedSurfaceSm : "")}
  flex: 1;
  border: none;
  border-radius: ${({ theme }) => theme.radius.pill}px;
  background: ${({ $active, theme }) =>
    $active ? theme.colors.surface : "transparent"};
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  white-space: nowrap;
  padding: ${({ theme }) => theme.spacing.xs}px
    ${({ theme }) => theme.spacing.md}px;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.textSecondary};
  transition: box-shadow 0.15s ease, color 0.15s ease;

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  "aria-label": ariaLabel,
}: SegmentedControlProps<T>) {
  return (
    <Track role="radiogroup" aria-label={ariaLabel}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Segment
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            $active={active}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </Segment>
        );
      })}
    </Track>
  );
}

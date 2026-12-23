"use client";

import styled from "styled-components";
import { Input, type InputProps } from "@/components/atoms/Input/Input";

export type AmountInputProps = Omit<
  InputProps,
  "type" | "value" | "onChange"
> & {
  value: number | null;
  onChange: (value: number | null) => void;
};

const Wrap = styled.div`
  position: relative;
  min-width: 0;

  input {
    padding-left: ${({ theme }) => theme.spacing.lg + theme.spacing.xs}px;
    font-variant-numeric: tabular-nums;
  }
`;

const Prefix = styled.span`
  position: absolute;
  top: 50%;
  left: ${({ theme }) => theme.spacing.md}px;
  transform: translateY(-50%);
  font-size: 0.875rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  pointer-events: none;
`;

/** Pound amount input without a visible label; pass `aria-label` or an `id` linked to a label. */
export function AmountInput({ value, onChange, ...props }: AmountInputProps) {
  return (
    <Wrap>
      <Prefix aria-hidden="true">£</Prefix>
      <Input
        type="number"
        inputMode="decimal"
        step="0.01"
        value={value ?? ""}
        onChange={(event) => {
          const next = event.target.value;
          onChange(next === "" ? null : Number(next));
        }}
        {...props}
      />
    </Wrap>
  );
}

"use client";

import { useId } from "react";
import { AmountInput } from "@/components/molecules/AmountInput/AmountInput";
import { FormField } from "@/components/molecules/FormField/FormField";

export type CurrencyFieldProps = {
  label: string;
  value: number | null;
  onChange: (value: number | null) => void;
  hint?: string;
  error?: string;
  id?: string;
};

export function CurrencyField({
  label,
  value,
  onChange,
  hint,
  error,
  id,
}: CurrencyFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <FormField id={inputId} label={label} hint={hint} error={error}>
      <AmountInput
        id={inputId}
        value={value}
        onChange={onChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || hint ? `${inputId}-message` : undefined}
      />
    </FormField>
  );
}

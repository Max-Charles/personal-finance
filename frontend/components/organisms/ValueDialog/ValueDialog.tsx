"use client";

import { useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { CurrencyField } from "@/components/molecules/CurrencyField/CurrencyField";
import { Dialog } from "@/components/molecules/Dialog/Dialog";

export type ValueDialogProps = {
  title: string;
  description?: string;
  label: string;
  initialValue?: number;
  onSave: (value: number) => void;
  onClose: () => void;
};

/** Asks for a single pound amount, e.g. a balance or a property value. */
export function ValueDialog({
  title,
  description,
  label,
  initialValue,
  onSave,
  onClose,
}: ValueDialogProps) {
  const [value, setValue] = useState<number | null>(initialValue ?? null);
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && value === null ? "Enter an amount" : undefined;

  return (
    <Dialog
      open
      onClose={onClose}
      title={title}
      onSubmit={() => {
        setSubmitted(true);
        if (value !== null) onSave(value);
      }}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" $accent>
            Save
          </Button>
        </>
      }
    >
      {description ? <Text $variant="muted">{description}</Text> : null}
      <CurrencyField label={label} value={value} onChange={setValue} error={error} />
    </Dialog>
  );
}

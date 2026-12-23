"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import { FormField } from "@/components/molecules/FormField/FormField";
import { isMonthKey } from "@/lib/finance/months";
import type { MonthKey } from "@/lib/finance/types";

export type AddMonthDialogProps = {
  suggested: MonthKey;
  existing: MonthKey[];
  /** Called with the chosen month, whether new or already recorded. */
  onSelect: (month: MonthKey) => void;
  onClose: () => void;
};

export function AddMonthDialog({
  suggested,
  existing,
  onSelect,
  onClose,
}: AddMonthDialogProps) {
  const id = useId();
  const [month, setMonth] = useState<string>(suggested);
  const [submitted, setSubmitted] = useState(false);

  const alreadyRecorded = existing.includes(month);
  const error = submitted && !isMonthKey(month) ? "Choose a month" : undefined;

  return (
    <Dialog
      open
      onClose={onClose}
      title="Add a month"
      onSubmit={() => {
        setSubmitted(true);
        if (isMonthKey(month)) onSelect(month);
      }}
      actions={
        <>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" $accent>
            {alreadyRecorded ? "Open month" : "Start month"}
          </Button>
        </>
      }
    >
      <FormField
        id={id}
        label="Month"
        error={error}
        hint={
          alreadyRecorded
            ? "This month is already recorded. You can open it to make changes."
            : "Amounts start from your targets, so you only change what was different."
        }
      >
        <Input
          id={id}
          type="month"
          value={month}
          onChange={(event) => setMonth(event.target.value)}
        />
      </FormField>
    </Dialog>
  );
}

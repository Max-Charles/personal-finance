"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import { FormField } from "@/components/molecules/FormField/FormField";
import type { CategoryGroup } from "@/lib/finance/types";

export type GroupDialogProps = {
  /** Group being renamed; omit to add a new one. */
  group?: CategoryGroup;
  onSave: (name: string) => void;
  onClose: () => void;
};

export function GroupDialog({ group, onSave, onClose }: GroupDialogProps) {
  const id = useId();
  const [name, setName] = useState(group?.name ?? "");
  const [submitted, setSubmitted] = useState(false);
  const error = submitted && !name.trim() ? "Enter a name" : undefined;

  return (
    <Dialog
      open
      onClose={onClose}
      title={group ? `Rename ${group.name}` : "Add group"}
      onSubmit={() => {
        setSubmitted(true);
        if (name.trim()) onSave(name.trim());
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
      <FormField id={id} label="Group name" error={error}>
        <Input
          id={id}
          value={name}
          autoFocus
          aria-invalid={error ? true : undefined}
          onChange={(event) => setName(event.target.value)}
        />
      </FormField>
    </Dialog>
  );
}

"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { Select } from "@/components/atoms/Select/Select";
import { CurrencyField } from "@/components/molecules/CurrencyField/CurrencyField";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import { FormField } from "@/components/molecules/FormField/FormField";
import { SegmentedControl } from "@/components/molecules/SegmentedControl/SegmentedControl";
import { formatCurrency } from "@/lib/finance/format";
import { CADENCE_LABELS, KIND_LABELS } from "@/lib/finance/labels";
import type {
  Cadence,
  Category,
  CategoryGroup,
  CategoryKind,
} from "@/lib/finance/types";

export type CategoryDraft = Omit<Category, "id" | "archived">;

export type CategoryDialogProps = {
  groups: CategoryGroup[];
  /** Category being edited; omit to add a new one. */
  category?: Category;
  /** Starting values for a new category. */
  defaults?: Partial<CategoryDraft>;
  onSave: (draft: CategoryDraft) => void;
  onToggleArchived?: () => void;
  onClose: () => void;
};

const CADENCE_OPTIONS = (Object.keys(CADENCE_LABELS) as Cadence[]).map(
  (value) => ({ value, label: CADENCE_LABELS[value] }),
);

export function CategoryDialog({
  groups,
  category,
  defaults,
  onSave,
  onToggleArchived,
  onClose,
}: CategoryDialogProps) {
  const nameId = useId();
  const groupFieldId = useId();
  const kindId = useId();
  const [name, setName] = useState(category?.name ?? defaults?.name ?? "");
  const [groupId, setGroupId] = useState(
    category?.groupId ?? defaults?.groupId ?? groups[0]?.id ?? "",
  );
  const [kind, setKind] = useState<CategoryKind>(
    category?.kind ?? defaults?.kind ?? "expense",
  );
  const [cadence, setCadence] = useState<Cadence>(
    category?.cadence ?? defaults?.cadence ?? "monthly",
  );
  const [target, setTarget] = useState<number | null>(
    category?.target ?? defaults?.target ?? null,
  );
  const [submitted, setSubmitted] = useState(false);

  const nameError = submitted && !name.trim() ? "Enter a name" : undefined;
  const targetError =
    submitted && (target === null || target < 0)
      ? "Enter a target of £0 or more"
      : undefined;

  function handleSubmit() {
    setSubmitted(true);
    if (!name.trim() || target === null || target < 0) return;
    onSave({ name: name.trim(), groupId, kind, cadence, target });
  }

  return (
    <Dialog
      open
      onClose={onClose}
      title={category ? `Edit ${category.name}` : "Add category"}
      onSubmit={handleSubmit}
      actions={
        <>
          {category && onToggleArchived ? (
            <Button onClick={onToggleArchived}>
              {category.archived ? "Restore" : "Archive"}
            </Button>
          ) : null}
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" $accent>
            Save
          </Button>
        </>
      }
    >
      <FormField id={nameId} label="Name" error={nameError}>
        <Input
          id={nameId}
          value={name}
          autoFocus
          aria-invalid={nameError ? true : undefined}
          onChange={(event) => setName(event.target.value)}
        />
      </FormField>

      <FormField id={groupFieldId} label="Group">
        <Select
          id={groupFieldId}
          value={groupId}
          onChange={(event) => setGroupId(event.target.value)}
        >
          {groups.map((group) => (
            <option key={group.id} value={group.id}>
              {group.name}
            </option>
          ))}
        </Select>
      </FormField>

      <FormField id={kindId} label="Type">
        <Select
          id={kindId}
          value={kind}
          onChange={(event) => setKind(event.target.value as CategoryKind)}
        >
          {(Object.keys(KIND_LABELS) as CategoryKind[]).map((value) => (
            <option key={value} value={value}>
              {KIND_LABELS[value]}
            </option>
          ))}
        </Select>
      </FormField>

      <SegmentedControl
        aria-label="How often"
        options={CADENCE_OPTIONS}
        value={cadence}
        onChange={setCadence}
      />

      <CurrencyField
        label={cadence === "monthly" ? "Target per month" : "Target per year"}
        value={target}
        onChange={setTarget}
        error={targetError}
        hint={
          cadence === "yearly" && target
            ? `About ${formatCurrency(target / 12)} a month to set aside`
            : undefined
        }
      />
    </Dialog>
  );
}

"use client";

import { useId, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { Input } from "@/components/atoms/Input/Input";
import { Select } from "@/components/atoms/Select/Select";
import { CurrencyField } from "@/components/molecules/CurrencyField/CurrencyField";
import { Dialog } from "@/components/molecules/Dialog/Dialog";
import { FormField } from "@/components/molecules/FormField/FormField";
import { formatMonth } from "@/lib/finance/format";
import { ACCOUNT_TYPE_LABELS, ACCOUNT_TYPE_ORDER } from "@/lib/finance/labels";
import type { Account, AccountType, MonthKey } from "@/lib/finance/types";

export type AccountDraft = {
  name: string;
  type: AccountType;
  /** Only collected when adding an account. */
  openingBalance?: number;
};

export type AccountDialogProps = {
  /** Account being edited; omit to add a new one. */
  account?: Account;
  /** Month the opening balance is recorded against. */
  month: MonthKey;
  onSave: (draft: AccountDraft) => void;
  onClose: () => void;
};

export function AccountDialog({
  account,
  month,
  onSave,
  onClose,
}: AccountDialogProps) {
  const nameId = useId();
  const typeId = useId();
  const [name, setName] = useState(account?.name ?? "");
  const [type, setType] = useState<AccountType>(account?.type ?? "savings");
  const [balance, setBalance] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const nameError = submitted && !name.trim() ? "Enter a name" : undefined;
  const balanceError =
    submitted && !account && balance === null ? "Enter a balance" : undefined;

  return (
    <Dialog
      open
      onClose={onClose}
      title={account ? `Edit ${account.name}` : "Add account"}
      onSubmit={() => {
        setSubmitted(true);
        if (!name.trim() || (!account && balance === null)) return;
        onSave({
          name: name.trim(),
          type,
          openingBalance: account ? undefined : (balance ?? 0),
        });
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
      <FormField id={nameId} label="Name" error={nameError}>
        <Input
          id={nameId}
          value={name}
          autoFocus
          placeholder="e.g. Marcus savings"
          aria-invalid={nameError ? true : undefined}
          onChange={(event) => setName(event.target.value)}
        />
      </FormField>
      <FormField id={typeId} label="Type">
        <Select
          id={typeId}
          value={type}
          onChange={(event) => setType(event.target.value as AccountType)}
        >
          {ACCOUNT_TYPE_ORDER.map((value) => (
            <option key={value} value={value}>
              {ACCOUNT_TYPE_LABELS[value]}
            </option>
          ))}
        </Select>
      </FormField>
      {account ? null : (
        <CurrencyField
          label={`Balance at end of ${formatMonth(month)}`}
          value={balance}
          onChange={setBalance}
          error={balanceError}
        />
      )}
    </Dialog>
  );
}

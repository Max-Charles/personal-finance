"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { MonthPicker } from "@/components/molecules/MonthPicker/MonthPicker";
import { AccountDialog } from "@/components/organisms/AccountDialog/AccountDialog";
import { AccountsList } from "@/components/organisms/AccountsList/AccountsList";
import { NetWorthCard } from "@/components/organisms/NetWorthCard/NetWorthCard";
import { PropertyCard } from "@/components/organisms/PropertyCard/PropertyCard";
import { ValueDialog } from "@/components/organisms/ValueDialog/ValueDialog";
import { useFinance } from "@/components/providers/FinanceProvider";
import { MoneyTemplate } from "@/components/templates/MoneyTemplate/MoneyTemplate";
import { netWorthSummary, recordedMonths } from "@/lib/finance/calculations";
import { formatMonth } from "@/lib/finance/format";
import { createId } from "@/lib/finance/ids";
import { addMonths, monthRange, valueAt } from "@/lib/finance/months";
import type { Account, MonthKey } from "@/lib/finance/types";

type DialogState =
  | { type: "balance"; account: Account }
  | { type: "account"; account?: Account }
  | { type: "property" }
  | null;

export default function AccountsPage() {
  const {
    data,
    addAccount,
    updateAccount,
    setAccountBalance,
    setPropertyValue,
  } = useFinance();

  const months = useMemo(() => {
    const recorded = recordedMonths(data);
    const first = recorded[0];
    const last = recorded.at(-1);
    return first && last ? monthRange(first, addMonths(last, 1)) : [];
  }, [data]);

  const [selected, setSelected] = useState<MonthKey | null>(null);
  const month = selected ?? recordedMonths(data).at(-1) ?? months[0];
  const [dialog, setDialog] = useState<DialogState>(null);
  const close = () => setDialog(null);

  const netWorth = useMemo(
    () => (month ? netWorthSummary(data, [month]) : null),
    [data, month],
  );

  if (!month) return null;

  return (
    <MoneyTemplate
      title="Money"
      description="What you own and what you owe"
      action={
        <Button $accent onClick={() => setDialog({ type: "account" })}>
          Add account
        </Button>
      }
      toolbar={<MonthPicker months={months} value={month} onChange={setSelected} />}
      highlights={
        <>
          {netWorth ? <NetWorthCard summary={netWorth} /> : null}
          <PropertyCard
            property={data.property}
            month={month}
            onUpdateValue={() => setDialog({ type: "property" })}
          />
        </>
      }
    >
      <AccountsList
        accounts={data.accounts}
        month={month}
        onUpdateBalance={(account) => setDialog({ type: "balance", account })}
        onEditAccount={(account) => setDialog({ type: "account", account })}
      />

      {dialog?.type === "balance" ? (
        <ValueDialog
          title={`Update ${dialog.account.name}`}
          description={`Balance at the end of ${formatMonth(month)}.`}
          label="Balance"
          initialValue={valueAt(dialog.account.balances, month)}
          onSave={(value) => {
            setAccountBalance(dialog.account.id, month, value);
            close();
          }}
          onClose={close}
        />
      ) : null}

      {dialog?.type === "property" ? (
        <ValueDialog
          title={`Update ${data.property.name} value`}
          description={`Estimated value in ${formatMonth(month)}. Used for net worth and mortgage equity.`}
          label="Estimated value"
          initialValue={valueAt(data.property.values, month)}
          onSave={(value) => {
            setPropertyValue(month, value);
            close();
          }}
          onClose={close}
        />
      ) : null}

      {dialog?.type === "account" ? (
        <AccountDialog
          account={dialog.account}
          month={month}
          onSave={({ name, type, openingBalance }) => {
            if (dialog.account) {
              updateAccount(dialog.account.id, { name, type });
            } else {
              addAccount({
                id: createId(name),
                name,
                type,
                balances: { [month]: openingBalance ?? 0 },
              });
            }
            close();
          }}
          onClose={close}
        />
      ) : null}
    </MoneyTemplate>
  );
}

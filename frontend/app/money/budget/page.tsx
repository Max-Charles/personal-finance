"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/atoms/Button/Button";
import { SegmentedControl } from "@/components/molecules/SegmentedControl/SegmentedControl";
import { BudgetPlanSummary } from "@/components/organisms/BudgetPlanSummary/BudgetPlanSummary";
import { CategoryDialog } from "@/components/organisms/CategoryDialog/CategoryDialog";
import { CategoryTargetsTable } from "@/components/organisms/CategoryTargetsTable/CategoryTargetsTable";
import { GroupDialog } from "@/components/organisms/GroupDialog/GroupDialog";
import { useFinance } from "@/components/providers/FinanceProvider";
import { MoneyTemplate } from "@/components/templates/MoneyTemplate/MoneyTemplate";
import { monthlyPlan, usualKind } from "@/lib/finance/calculations";
import { createId } from "@/lib/finance/ids";
import type { Cadence, Category, CategoryGroup } from "@/lib/finance/types";

type DialogState =
  | { type: "category"; category?: Category; groupId?: string }
  | { type: "group"; group?: CategoryGroup }
  | null;

type ArchiveFilter = "active" | "all";

export default function BudgetPage() {
  const { data, addGroup, updateGroup, addCategory, updateCategory } =
    useFinance();
  const [dialog, setDialog] = useState<DialogState>(null);
  const [filter, setFilter] = useState<ArchiveFilter>("active");
  const [cadence, setCadence] = useState<Cadence>("monthly");

  const plan = useMemo(() => monthlyPlan(data.categories), [data.categories]);
  const archivedCount = data.categories.filter((c) => c.archived).length;
  const close = () => setDialog(null);

  return (
    <MoneyTemplate
      title="Money"
      description="Targets for each category. Monthly check-ins start from these."
      action={
        <Button $accent onClick={() => setDialog({ type: "group" })}>
          Add group
        </Button>
      }
      toolbar={
        <>
          <SegmentedControl
            aria-label="Expense cadence"
            options={[
              { value: "monthly", label: "Monthly expenses" },
              { value: "yearly", label: "Annual expenses" },
            ]}
            value={cadence}
            onChange={setCadence}
          />
          {archivedCount > 0 ? (
            <SegmentedControl
              aria-label="Which categories to show"
              options={[
                { value: "active", label: "Active" },
                { value: "all", label: `All (${archivedCount} archived)` },
              ]}
              value={filter}
              onChange={setFilter}
            />
          ) : null}
        </>
      }
    >
      <BudgetPlanSummary plan={plan} />
      <CategoryTargetsTable
        groups={data.groups}
        categories={data.categories}
        cadence={cadence}
        showArchived={filter === "all"}
        onAddCategory={(groupId) => setDialog({ type: "category", groupId })}
        onEditCategory={(category) => setDialog({ type: "category", category })}
        onEditGroup={(group) => setDialog({ type: "group", group })}
      />

      {dialog?.type === "category" ? (
        <CategoryDialog
          groups={[...data.groups].sort((a, b) => a.order - b.order)}
          category={dialog.category}
          defaults={
            dialog.groupId
              ? {
                  groupId: dialog.groupId,
                  kind: usualKind(data.categories, dialog.groupId),
                  cadence,
                }
              : { cadence }
          }
          onSave={(draft) => {
            if (dialog.category) updateCategory(dialog.category.id, draft);
            else addCategory({ id: createId(draft.name), ...draft });
            close();
          }}
          onToggleArchived={
            dialog.category
              ? () => {
                  updateCategory(dialog.category!.id, {
                    archived: !dialog.category!.archived,
                  });
                  close();
                }
              : undefined
          }
          onClose={close}
        />
      ) : null}

      {dialog?.type === "group" ? (
        <GroupDialog
          group={dialog.group}
          onSave={(name) => {
            if (dialog.group) updateGroup(dialog.group.id, { name });
            else
              addGroup({
                id: createId(name),
                name,
                order: Math.max(0, ...data.groups.map((g) => g.order)) + 1,
              });
            close();
          }}
          onClose={close}
        />
      ) : null}
    </MoneyTemplate>
  );
}

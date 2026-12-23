import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";

export default function MoneyPage() {
  return (
    <PageTemplate
      title="Money"
      description="Your regular money, assets and debts"
      action={<Button $accent>Add item</Button>}
    >
      <Card>
        <Text $variant="accent">Regular money</Text>
        <Text $variant="muted">
          Placeholder list of income, bills, and other repeating amounts.
        </Text>
      </Card>
      <Card>
        <Text $variant="accent">Assets and debts</Text>
        <Text $variant="muted">
          Placeholder list of what you own and what you owe.
        </Text>
      </Card>
    </PageTemplate>
  );
}

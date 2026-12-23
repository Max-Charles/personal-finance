import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";

export default function ForecastPage() {
  return (
    <PageTemplate
      title="Forecast"
      description="Where you're heading"
      action={<Button $accent>Save scenario</Button>}
    >
      <Card>
        <Text $variant="accent">Outlook</Text>
        <Text $variant="muted">
          Placeholder projection of balances over the coming months.
        </Text>
      </Card>
      <Card>
        <Text $variant="accent">Scenario</Text>
        <Text $variant="muted">
          Placeholder notes for the scenario you are viewing.
        </Text>
      </Card>
    </PageTemplate>
  );
}

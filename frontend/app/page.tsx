import { Button } from "@/components/atoms/Button/Button";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";

export default function OverviewPage() {
  return (
    <PageTemplate
      title="Overview"
      description="Where you stand this month"
      action={<Button $accent>Start check-in</Button>}
    >
      <Card>
        <Text $variant="accent">This month</Text>
        <Text $variant="muted">
          Placeholder summary of income, spending, and what is left.
        </Text>
        <Text>
          <a href="#overview-details">Jump to details</a>
        </Text>
      </Card>
      <section id="overview-details">
        <Card>
          <Text $variant="accent">Details</Text>
          <Text $variant="muted">
            Placeholder breakdown of the details for this month.
          </Text>
        </Card>
      </section>
      <Card>
        <Text $variant="accent">Notes</Text>
        <Text $variant="muted">
          Placeholder notes for the overview this month.
        </Text>
      </Card>
      <Card>
        <Text $variant="accent">Upcoming</Text>
        <Text $variant="muted">
          Placeholder list of the next items that need attention.
        </Text>
      </Card>
    </PageTemplate>
  );
}

"use client";

import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { TargetBar } from "@/components/molecules/TargetBar/TargetBar";
import { VarianceBadge } from "@/components/molecules/VarianceBadge/VarianceBadge";
import type { BudgetGroupStatus } from "@/lib/finance/calculations";

export type BudgetStatusListProps = {
  groups: BudgetGroupStatus[];
};

const Group = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.sm}px;

  & + & {
    padding-top: ${({ theme }) => theme.spacing.md}px;
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}26`};
  }
`;

const GroupHeader = styled.header`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs}px;
`;

const GroupName = styled.h3`
  flex: 1;
  margin: 0;
  font-size: 0.95rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

export function BudgetStatusList({ groups }: BudgetStatusListProps) {
  return (
    <Card>
      <Text $variant="accent">Spending against targets</Text>
      {groups.map(({ group, lines, actual, variance }) => (
        <Group key={group.id} aria-label={group.name}>
          <GroupHeader>
            <GroupName>{group.name}</GroupName>
            <Amount value={actual} $size="sm" />
            <VarianceBadge variance={variance} />
          </GroupHeader>
          {lines.map((line) => (
            <TargetBar
              key={line.category.id}
              label={line.category.name}
              actual={line.actual}
              target={line.target}
              status={<VarianceBadge variance={line.variance} />}
            />
          ))}
        </Group>
      ))}
    </Card>
  );
}

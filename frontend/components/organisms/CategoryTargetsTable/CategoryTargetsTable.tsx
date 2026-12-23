"use client";

import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Badge } from "@/components/atoms/Badge/Badge";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { usualKind } from "@/lib/finance/calculations";
import { KIND_LABELS } from "@/lib/finance/labels";
import type { Cadence, Category, CategoryGroup } from "@/lib/finance/types";

export type CategoryTargetsTableProps = {
  groups: CategoryGroup[];
  categories: Category[];
  /** Only categories with this cadence are listed. */
  cadence: Cadence;
  showArchived: boolean;
  onAddCategory: (groupId: string) => void;
  onEditCategory: (category: Category) => void;
  onEditGroup: (group: CategoryGroup) => void;
};

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg}px;
`;

const GroupHeader = styled.header`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const GroupTitle = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
`;

const GroupName = styled.h2`
  margin: 0;
  font-size: 1rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Rows = styled.ul`
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
`;

const Row = styled.li<{ $archived?: boolean }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
  padding: ${({ theme }) => theme.spacing.xs}px 0;
  opacity: ${({ $archived }) => ($archived ? 0.55 : 1)};

  & + & {
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}26`};
  }
`;

const NameCell = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const TargetCell = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 0.7rem;
  color: ${({ theme }) => theme.colors.textSecondary};
`;

export function CategoryTargetsTable({
  groups,
  categories,
  cadence,
  showArchived,
  onAddCategory,
  onEditCategory,
  onEditGroup,
}: CategoryTargetsTableProps) {
  const period = cadence === "yearly" ? "year" : "month";

  return (
    <List>
      {[...groups]
        .sort((a, b) => a.order - b.order)
        .map((group) => {
          const allInGroup = categories.filter((c) => c.groupId === group.id);
          const inGroup = allInGroup.filter((c) => c.cadence === cadence);
          if (allInGroup.length > 0 && inGroup.length === 0) return null;

          const active = inGroup.filter((c) => !c.archived);
          const visible = showArchived ? inGroup : active;
          const groupKind = usualKind(categories, group.id);
          const total = active.reduce((sum, c) => sum + c.target, 0);

          return (
            <Card key={group.id}>
              <GroupHeader>
                <GroupTitle>
                  <GroupName>{group.name}</GroupName>
                  <Text $variant="muted">
                    <Amount value={total} $size="sm" $tone="muted" /> a{" "}
                    {period}
                  </Text>
                </GroupTitle>
                <IconButton
                  $size={36}
                  aria-label={`Rename ${group.name}`}
                  onClick={() => onEditGroup(group)}
                >
                  ✎
                </IconButton>
                <IconButton
                  $size={36}
                  aria-label={`Add category to ${group.name}`}
                  onClick={() => onAddCategory(group.id)}
                >
                  +
                </IconButton>
              </GroupHeader>

              {visible.length === 0 ? (
                <Text $variant="muted">No categories yet.</Text>
              ) : (
                <Rows>
                  {visible.map((category) => (
                    <Row key={category.id} $archived={category.archived}>
                      <NameCell>
                        {category.name}
                        {category.kind !== groupKind ? (
                          <Badge>{KIND_LABELS[category.kind]}</Badge>
                        ) : null}
                        {category.archived ? <Badge>Archived</Badge> : null}
                      </NameCell>
                      <TargetCell>
                        <Amount value={category.target} $size="sm" />
                        per {period}
                      </TargetCell>
                      <IconButton
                        $size={32}
                        aria-label={`Edit ${category.name}`}
                        onClick={() => onEditCategory(category)}
                      >
                        ✎
                      </IconButton>
                    </Row>
                  ))}
                </Rows>
              )}
            </Card>
          );
        })}
    </List>
  );
}

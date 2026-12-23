"use client";

import styled from "styled-components";
import { Amount } from "@/components/atoms/Amount/Amount";
import { Badge } from "@/components/atoms/Badge/Badge";
import { Button } from "@/components/atoms/Button/Button";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { Text } from "@/components/atoms/Text/Text";
import { Card } from "@/components/molecules/Card/Card";
import { formatMonth } from "@/lib/finance/format";
import { ACCOUNT_TYPE_LABELS, ACCOUNT_TYPE_ORDER } from "@/lib/finance/labels";
import { addMonths, valueAt } from "@/lib/finance/months";
import type { Account, MonthKey } from "@/lib/finance/types";

export type AccountsListProps = {
  accounts: Account[];
  month: MonthKey;
  onUpdateBalance: (account: Account) => void;
  onEditAccount: (account: Account) => void;
};

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg}px;
`;

const GroupHeader = styled.header`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm}px;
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

const Row = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;
  padding: ${({ theme }) => theme.spacing.xs}px 0;

  & + & {
    border-top: 1px solid ${({ theme }) => `${theme.colors.textSecondary}26`};
  }
`;

const Name = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textPrimary};
`;

const Balance = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-size: 0.7rem;
`;

export function AccountsList({
  accounts,
  month,
  onUpdateBalance,
  onEditAccount,
}: AccountsListProps) {
  const previousMonth = addMonths(month, -1);

  return (
    <List>
      {ACCOUNT_TYPE_ORDER.map((type) => {
        const ofType = accounts.filter((a) => a.type === type);
        if (ofType.length === 0) return null;
        const subtotal = ofType.reduce(
          (total, a) => total + (valueAt(a.balances, month) ?? 0),
          0,
        );

        return (
          <Card key={type}>
            <GroupHeader>
              <GroupName>{ACCOUNT_TYPE_LABELS[type]}</GroupName>
              <Amount value={subtotal} $size="md" />
            </GroupHeader>
            <Rows>
              {ofType.map((account) => {
                const balance = valueAt(account.balances, month);
                const previous = valueAt(account.balances, previousMonth);
                const recordedThisMonth = month in account.balances;

                return (
                  <Row key={account.id}>
                    <Name>
                      {account.name}
                      {balance !== undefined && !recordedThisMonth ? (
                        <Text $variant="muted" as="span">
                          Not updated for {formatMonth(month, "short")}
                        </Text>
                      ) : null}
                    </Name>
                    <Balance>
                      {balance === undefined ? (
                        <Badge>No balance yet</Badge>
                      ) : (
                        <>
                          <Amount value={balance} $size="sm" />
                          {previous !== undefined && recordedThisMonth ? (
                            <Amount
                              value={balance - previous}
                              $size="sm"
                              signed
                              colorBySign
                            />
                          ) : null}
                        </>
                      )}
                    </Balance>
                    <Button onClick={() => onUpdateBalance(account)}>
                      Update
                    </Button>
                    <IconButton
                      $size={32}
                      aria-label={`Edit ${account.name}`}
                      onClick={() => onEditAccount(account)}
                    >
                      ✎
                    </IconButton>
                  </Row>
                );
              })}
            </Rows>
          </Card>
        );
      })}
    </List>
  );
}

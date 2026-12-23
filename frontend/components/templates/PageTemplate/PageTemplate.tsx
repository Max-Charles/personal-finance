"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Heading, Text } from "@/components/atoms/Text/Text";
import {
  CONTENT_MAX_WIDTH_PX,
  DESKTOP_NAV_BREAKPOINT_PX,
} from "@/lib/layout";

export type PageTemplateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
};

const Main = styled.main`
  width: 100%;
  max-width: ${CONTENT_MAX_WIDTH_PX}px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.lg}px
    ${({ theme }) => theme.spacing.md}px
    ${({ theme }) => theme.spacing.xl}px;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl}px;
  min-width: 0;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    padding: ${({ theme }) => theme.spacing.xl}px
      ${({ theme }) => theme.spacing.lg}px;
  }
`;

const PageHeader = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md}px;
  min-width: 0;
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs}px;
  min-width: 0;
`;

const Description = styled(Text)`
  display: none;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    display: block;
  }
`;

const Action = styled.div`
  flex-shrink: 0;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg}px;
  min-width: 0;
`;

export function PageTemplate({
  title,
  description,
  action,
  children,
}: PageTemplateProps) {
  return (
    <Main>
      <PageHeader>
        <TitleBlock>
          <Heading>{title}</Heading>
          {description ? (
            <Description $variant="muted">{description}</Description>
          ) : null}
        </TitleBlock>
        {action ? <Action>{action}</Action> : null}
      </PageHeader>
      <Content>{children}</Content>
    </Main>
  );
}

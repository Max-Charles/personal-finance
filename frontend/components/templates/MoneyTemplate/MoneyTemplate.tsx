"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { MoneySubNav } from "@/components/organisms/MoneySubNav/MoneySubNav";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";
import { DESKTOP_NAV_BREAKPOINT_PX } from "@/lib/layout";

export type MoneyTemplateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  /** Controls shown under the tabs, e.g. a month picker. */
  toolbar?: ReactNode;
  /** Cards shown side by side on wide screens. */
  highlights?: ReactNode;
  children?: ReactNode;
};

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Highlights = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.lg}px;
  align-items: start;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

export function MoneyTemplate({
  title,
  description,
  action,
  toolbar,
  highlights,
  children,
}: MoneyTemplateProps) {
  return (
    <PageTemplate title={title} description={description} action={action}>
      <MoneySubNav />
      {toolbar ? <Toolbar>{toolbar}</Toolbar> : null}
      {highlights ? <Highlights>{highlights}</Highlights> : null}
      {children}
    </PageTemplate>
  );
}

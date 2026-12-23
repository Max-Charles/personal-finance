"use client";

import type { ReactNode } from "react";
import styled from "styled-components";
import { Text } from "@/components/atoms/Text/Text";
import { PageTemplate } from "@/components/templates/PageTemplate/PageTemplate";
import { DESKTOP_NAV_BREAKPOINT_PX } from "@/lib/layout";

export type DashboardTemplateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  /** Period controls shown above the tiles. */
  controls?: ReactNode;
  /** Short description of the period being shown. */
  periodLabel?: string;
  tiles: ReactNode;
  /** Cards shown in a row under the tiles. */
  highlights?: ReactNode;
  main?: ReactNode;
  aside?: ReactNode;
};

const Controls = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm}px;
`;

const Highlights = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({ theme }) => theme.spacing.lg}px;
  align-items: start;
`;

const Columns = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${({ theme }) => theme.spacing.lg}px;
  align-items: start;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
  }
`;

const Column = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.lg}px;
  min-width: 0;
`;

export function DashboardTemplate({
  title,
  description,
  action,
  controls,
  periodLabel,
  tiles,
  highlights,
  main,
  aside,
}: DashboardTemplateProps) {
  return (
    <PageTemplate title={title} description={description} action={action}>
      {controls || periodLabel ? (
        <Controls>
          {controls}
          {periodLabel ? <Text $variant="muted">{periodLabel}</Text> : null}
        </Controls>
      ) : null}
      {tiles}
      {highlights ? <Highlights>{highlights}</Highlights> : null}
      {main || aside ? (
        <Columns>
          <Column>{main}</Column>
          <Column>{aside}</Column>
        </Columns>
      ) : null}
    </PageTemplate>
  );
}

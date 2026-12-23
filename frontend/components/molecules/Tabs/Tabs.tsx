"use client";

import Link from "next/link";
import styled from "styled-components";
import { DESKTOP_NAV_BREAKPOINT_PX } from "@/lib/layout";
import { insetSurface, raisedSurfaceSm } from "@/lib/theme/mixins";

export type TabItem = {
  href: string;
  label: string;
};

export type TabsProps = {
  items: TabItem[];
  activeHref: string;
  "aria-label": string;
};

const Nav = styled.nav`
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
  padding: 6px;
  margin: -6px;
`;

const List = styled.ul`
  ${insetSurface}
  display: flex;
  gap: 4px;
  margin: 0;
  padding: 4px;
  list-style: none;

  li {
    flex: 1;
  }

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    display: inline-flex;

    li {
      flex: 0 0 auto;
    }
  }
`;

const TabLink = styled(Link)<{ $active: boolean }>`
  ${({ $active }) => ($active ? raisedSurfaceSm : "")}
  display: block;
  text-align: center;
  border-radius: ${({ theme }) => theme.radius.pill}px;
  padding: ${({ theme }) => theme.spacing.xs}px
    ${({ theme }) => theme.spacing.sm}px;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    padding: ${({ theme }) => theme.spacing.xs}px
      ${({ theme }) => theme.spacing.md}px;
  }
  font-size: 0.85rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  white-space: nowrap;
  text-decoration: none;
  color: ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.textSecondary};

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export function Tabs({ items, activeHref, "aria-label": ariaLabel }: TabsProps) {
  return (
    <Nav aria-label={ariaLabel}>
      <List>
        {items.map(({ href, label }) => {
          const active = href === activeHref;
          return (
            <li key={href}>
              <TabLink
                href={href}
                $active={active}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </TabLink>
            </li>
          );
        })}
      </List>
    </Nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styled from "styled-components";
import { AccountMenu } from "@/components/molecules/AccountMenu/AccountMenu";
import { ThemeToggle } from "@/components/molecules/ThemeToggle/ThemeToggle";
import {
  CONTENT_MAX_WIDTH_PX,
  DESKTOP_NAV_BREAKPOINT_PX,
} from "@/lib/layout";
import { pressedSurface, raisedSurfaceSm } from "@/lib/theme/mixins";

const NAV_LINKS = [
  { href: "/", label: "Overview" },
  { href: "/money", label: "Money" },
  { href: "/forecast", label: "Forecast" },
] as const;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 10;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid
    ${({ theme }) => `${theme.colors.textSecondary}33`};
`;

const Inner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${({ theme }) => theme.spacing.lg}px;
  row-gap: ${({ theme }) => theme.spacing.sm}px;
  width: 100%;
  max-width: ${CONTENT_MAX_WIDTH_PX}px;
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.md}px;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    flex-wrap: nowrap;
    padding: ${({ theme }) => theme.spacing.md}px
      ${({ theme }) => theme.spacing.lg}px;
  }
`;

const Actions = styled.div`
  order: 1;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm}px;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    order: 2;
  }
`;

const Nav = styled.nav`
  order: 2;
  display: flex;
  width: 100%;
  min-width: 0;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    order: 1;
    width: auto;
    flex: 1;
  }
`;

const NavList = styled.ul`
  display: flex;
  width: 100%;
  gap: ${({ theme }) => theme.spacing.xs}px;
  margin: 0;
  padding: 0;
  list-style: none;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    width: auto;
    gap: ${({ theme }) => theme.spacing.sm}px;
  }
`;

const NavItem = styled.li`
  flex: 1;
  min-width: 0;

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    flex: 0 0 auto;
  }
`;

const NavLink = styled(Link)<{ $active: boolean }>`
  ${raisedSurfaceSm}
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.xs}px;
  border-radius: ${({ theme }) => theme.radius.pill}px;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: ${({ $active }) => ($active ? 700 : 500)};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.accent : theme.colors.textSecondary};
  transition: box-shadow 0.15s ease;

  &:active {
    ${pressedSurface}
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  @media (min-width: ${DESKTOP_NAV_BREAKPOINT_PX}px) {
    width: auto;
    padding: ${({ theme }) => theme.spacing.sm}px
      ${({ theme }) => theme.spacing.md}px;
  }
`;

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppHeader() {
  const pathname = usePathname();

  return (
    <Header>
      <Inner>
        <Actions>
          <ThemeToggle />
          <AccountMenu />
        </Actions>
        <Nav aria-label="Primary">
          <NavList>
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActivePath(pathname, href);
              return (
                <NavItem key={href}>
                  <NavLink
                    href={href}
                    $active={active}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </NavLink>
                </NavItem>
              );
            })}
          </NavList>
        </Nav>
      </Inner>
    </Header>
  );
}

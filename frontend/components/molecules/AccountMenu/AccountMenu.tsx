"use client";

import { useEffect, useId, useRef, useState } from "react";
import styled from "styled-components";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { raisedSurface } from "@/lib/theme/mixins";

const Wrap = styled.div`
  position: relative;
  flex-shrink: 0;
`;

const Menu = styled.div`
  ${raisedSurface}
  position: absolute;
  top: calc(100% + ${({ theme }) => theme.spacing.sm}px);
  right: 0;
  z-index: 20;
  min-width: 10rem;
  padding: ${({ theme }) => theme.spacing.xs}px;
  border-radius: ${({ theme }) => theme.radius.sm}px;
`;

const MenuItem = styled.button`
  display: block;
  width: 100%;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.875rem;
  font-weight: 600;
  text-align: left;
  color: ${({ theme }) => theme.colors.textPrimary};
  padding: ${({ theme }) => theme.spacing.sm}px
    ${({ theme }) => theme.spacing.md}px;
  border-radius: ${({ theme }) => theme.radius.sm}px;

  &:hover,
  &:focus-visible {
    color: ${({ theme }) => theme.colors.accent};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }
`;

export function AccountMenu() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    itemRef.current?.focus();

    function onPointerDown(event: PointerEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        wrapRef.current?.querySelector("button")?.focus();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <Wrap ref={wrapRef}>
      <IconButton
        aria-label="Account menu"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        $size={40}
        onClick={() => setOpen((value) => !value)}
      >
        M
      </IconButton>
      {open ? (
        <Menu id={menuId} role="menu">
          <MenuItem
            ref={itemRef}
            type="button"
            role="menuitem"
            onClick={() => setOpen(false)}
          >
            Log out
          </MenuItem>
        </Menu>
      ) : null}
    </Wrap>
  );
}

"use client";

import styled from "styled-components";
import { IconButton } from "@/components/atoms/IconButton/IconButton";
import { useThemeMode } from "@/components/providers/ThemeProvider";

const Icon = styled.svg`
  width: 1.15em;
  height: 1.15em;
  display: block;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
`;

function SunIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
    </Icon>
  );
}

function MoonIcon() {
  return (
    <Icon viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z" />
    </Icon>
  );
}

export function ThemeToggle() {
  const { mode, setMode } = useThemeMode();
  const isDark = mode === "darkNeumorphism";

  return (
    <IconButton
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      $size={40}
      onClick={() => setMode(isDark ? "neumorphism" : "darkNeumorphism")}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </IconButton>
  );
}

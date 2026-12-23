import type { AppTheme } from "./types";

/** Neutral soft-UI surface — element and page share this color. */
const surface = "#e6e9ef";
const shadowDark = "#c2c8d4";
const shadowLight = "#ffffff";

export const neumorphismTheme: AppTheme = {
  mode: "neumorphism",
  colors: {
    background: surface,
    surface,
    textPrimary: "#4f5563",
    textSecondary: "#8b9099",
    accent: "#7b6fd6",
    positive: "#2f9e72",
    negative: "#d0605e",
  },
  shadows: {
    raised: `10px 10px 20px ${shadowDark}, -10px -10px 20px ${shadowLight}`,
    raisedSm: `5px 5px 10px ${shadowDark}, -5px -5px 10px ${shadowLight}`,
    inset: `inset 4px 4px 8px ${shadowDark}, inset -4px -4px 8px ${shadowLight}`,
    pressed: `inset 5px 5px 10px ${shadowDark}, inset -5px -5px 10px ${shadowLight}`,
  },
  effects: {},
  radius: {
    sm: 16,
    md: 22,
    lg: 28,
    pill: 9999,
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 24,
    xl: 32,
  },
  typography: {
    fontFamily: '"Segoe UI", system-ui, -apple-system, sans-serif',
  },
};
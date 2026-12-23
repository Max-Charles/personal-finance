import type { AppTheme } from "./types";

/** Dark soft-UI — surface matches page; shadows carve depth from the same base. */
const surface = "#2a2e35";
const shadowDark = "#1c1f26";
const shadowLight = "#3a404c";

export const darkNeumorphismTheme: AppTheme = {
  mode: "darkNeumorphism",
  colors: {
    background: surface,
    surface,
    textPrimary: "#e8eaef",
    textSecondary: "#9aa0ab",
    accent: "#9b8bf5",
    positive: "#5cc99a",
    negative: "#f0807d",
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
import type { AppTheme } from "./types";

/** Placeholder glass theme — refine when we switch focus to glassmorphism. */
export const glassmorphismTheme: AppTheme = {
  mode: "glassmorphism",
  colors: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    surface: "rgba(255, 255, 255, 0.15)",
    textPrimary: "#ffffff",
    textSecondary: "rgba(255, 255, 255, 0.75)",
    accent: "#a29bfe",
  },
  shadows: {
    raised: "0 8px 32px rgba(0, 0, 0, 0.2)",
    raisedSm: "0 4px 16px rgba(0, 0, 0, 0.15)",
    inset: "inset 0 2px 8px rgba(0, 0, 0, 0.12)",
    pressed: "0 4px 16px rgba(0, 0, 0, 0.25)",
  },
  effects: {
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(255, 255, 255, 0.25)",
  },
  radius: {
    sm: 12,
    md: 16,
    lg: 20,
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
    fontFamily: "system-ui, -apple-system, sans-serif",
  },
};
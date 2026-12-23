import { darkNeumorphismTheme } from "./darkNeumorphism";
import { neumorphismTheme } from "./neumorphism";
import type { AppTheme, ThemeMode } from "./types";

export type { AppTheme, ThemeMode } from "./types";

export const themes: Record<ThemeMode, AppTheme> = {
  neumorphism: neumorphismTheme,
  darkNeumorphism: darkNeumorphismTheme,
};

export const defaultThemeMode: ThemeMode = "neumorphism";

export function getTheme(mode: ThemeMode): AppTheme {
  return themes[mode];
}
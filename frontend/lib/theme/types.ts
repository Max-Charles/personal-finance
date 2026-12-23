export type ThemeMode = "neumorphism" | "darkNeumorphism";

export interface ThemeColors {
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  positive: string;
  negative: string;
}

export interface ThemeShadows {
  raised: string;
  raisedSm: string;
  inset: string;
  pressed: string;
}

export interface ThemeEffects {
  border?: string;
}

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
  shadows: ThemeShadows;
  effects: ThemeEffects;
  radius: {
    sm: number;
    md: number;
    lg: number;
    pill: number;
  };
  spacing: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  typography: {
    fontFamily: string;
  };
}
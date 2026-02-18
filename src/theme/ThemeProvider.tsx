import React, { createContext, useCallback, useMemo, useState } from "react";
import type { PropsWithChildren } from "react";
import { darkColors, lightColors } from "./colors";
import type { AppColors } from "./colors";
import { typography } from "./typography";
import { spacing } from "./spacing";
import { radius } from "./radius";
import { createShadows } from "./shadows";
import { createButtonStyles } from "./buttons";
import { createInputStyles } from "./inputs";
import { createLayout } from "./layout";
import type { Typography } from "./typography";
import type { Spacing } from "./spacing";
import type { Radius } from "./radius";
import type { Shadows } from "./shadows";
import type { ButtonStyles } from "./buttons";
import type { InputStyles } from "./inputs";
import type { Layout } from "./layout";

export type ThemeName = "light" | "dark";

export interface AppTheme {
  colors: AppColors;
  typography: Typography;
  spacing: Spacing;
  radius: Radius;
  shadows: Shadows;
  buttons: ButtonStyles;
  inputs: InputStyles;
  layout: Layout;
}

const createTheme = (colors: AppColors): AppTheme => {
  const shadows = createShadows(colors);

  return {
    colors,
    typography,
    spacing,
    radius,
    shadows,
    buttons: createButtonStyles({ colors, typography, spacing, radius, shadows }),
    inputs: createInputStyles({ colors, typography, spacing, radius }),
    layout: createLayout(spacing),
  };
};

export const lightTheme: AppTheme = createTheme(lightColors);
export const darkTheme: AppTheme = createTheme(darkColors);

export interface ThemeContextValue {
  theme: AppTheme;
  themeName: ThemeName;
  setTheme: (name: ThemeName) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export interface ThemeProviderProps {
  initialThemeName?: ThemeName;
}

export const ThemeProvider = ({
  children,
  initialThemeName = "light",
}: PropsWithChildren<ThemeProviderProps>) => {
  const [themeName, setThemeName] = useState<ThemeName>(initialThemeName);

  const setTheme = useCallback((name: ThemeName) => {
    setThemeName(name);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeName((current) => (current === "light" ? "dark" : "light"));
  }, []);

  const theme = useMemo(() => (themeName === "light" ? lightTheme : darkTheme), [themeName]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, themeName, setTheme, toggleTheme }),
    [theme, themeName, setTheme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

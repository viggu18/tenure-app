import { darkTheme, lightTheme } from "./ThemeProvider";
import type { AppColors } from "./colors";

type LegacyColors = AppColors & {
  text: string;
  danger: string;
};

type LegacyTheme = typeof lightTheme & {
  colors: LegacyColors;
  shadow: typeof lightTheme.shadows;
};

export const theme: LegacyTheme = {
  ...lightTheme,
  colors: {
    ...lightTheme.colors,
    text: lightTheme.colors.textPrimary,
    danger: lightTheme.colors.error,
  },
  shadow: lightTheme.shadows,
};

export { lightTheme, darkTheme };
export type { AppTheme } from "./ThemeProvider";

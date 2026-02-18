import type { TextStyle, ViewStyle } from "react-native";
import type { AppColors } from "./colors";
import type { Typography } from "./typography";
import type { Spacing } from "./spacing";
import type { Radius } from "./radius";
import type { Shadows } from "./shadows";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger"
  | "disabled";

export interface ButtonStyleSet {
  container: ViewStyle;
  text: TextStyle;
  gradient?: string[];
}

export type ButtonStyles = Record<ButtonVariant, ButtonStyleSet>;

export interface ButtonThemeTokens {
  colors: AppColors;
  typography: Typography;
  spacing: Spacing;
  radius: Radius;
  shadows: Shadows;
}

export const createButtonStyles = (theme: ButtonThemeTokens): ButtonStyles => {
  const baseContainer: ViewStyle = {
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm + 2,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  };

  const baseText: TextStyle = {
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight,
    lineHeight: theme.typography.button.lineHeight,
    letterSpacing: theme.typography.button.letterSpacing,
  };

  return {
    primary: {
      container: {
        ...baseContainer,
        backgroundColor: theme.colors.primary,
        ...theme.shadows.card,
      },
      text: {
        ...baseText,
        color: theme.colors.surface,
      },
      gradient: [theme.colors.primary, theme.colors.secondary],
    },
    secondary: {
      container: {
        ...baseContainer,
        backgroundColor: theme.colors.secondary,
      },
      text: {
        ...baseText,
        color: theme.colors.surface,
      },
    },
    outline: {
      container: {
        ...baseContainer,
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: theme.colors.primary,
      },
      text: {
        ...baseText,
        color: theme.colors.primary,
      },
    },
    ghost: {
      container: {
        ...baseContainer,
        backgroundColor: "transparent",
      },
      text: {
        ...baseText,
        color: theme.colors.textPrimary,
      },
    },
    danger: {
      container: {
        ...baseContainer,
        backgroundColor: theme.colors.error,
      },
      text: {
        ...baseText,
        color: theme.colors.surface,
      },
    },
    disabled: {
      container: {
        ...baseContainer,
        backgroundColor: theme.colors.disabled,
      },
      text: {
        ...baseText,
        color: theme.colors.textMuted,
      },
    },
  };
};

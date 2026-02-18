import type { TextStyle, ViewStyle } from "react-native";
import type { AppColors } from "./colors";
import type { Typography } from "./typography";
import type { Spacing } from "./spacing";
import type { Radius } from "./radius";

export type InputState = "default" | "focused" | "error" | "disabled";

export interface InputStyleSet {
  container: ViewStyle;
  text: TextStyle;
  placeholderColor: string;
}

export type InputStyles = Record<InputState, InputStyleSet>;

export interface InputThemeTokens {
  colors: AppColors;
  typography: Typography;
  spacing: Spacing;
  radius: Radius;
}

export const createInputStyles = (theme: InputThemeTokens): InputStyles => {
  const baseContainer: ViewStyle = {
    borderWidth: 1,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm + 2,
    backgroundColor: theme.colors.surface,
  };

  const baseText: TextStyle = {
    fontSize: theme.typography.body.fontSize,
    fontWeight: theme.typography.body.fontWeight,
    lineHeight: theme.typography.body.lineHeight,
    letterSpacing: theme.typography.body.letterSpacing,
    color: theme.colors.textPrimary,
  };

  return {
    default: {
      container: {
        ...baseContainer,
        borderColor: theme.colors.border,
      },
      text: baseText,
      placeholderColor: theme.colors.textMuted,
    },
    focused: {
      container: {
        ...baseContainer,
        borderColor: theme.colors.primary,
      },
      text: baseText,
      placeholderColor: theme.colors.textMuted,
    },
    error: {
      container: {
        ...baseContainer,
        borderColor: theme.colors.error,
      },
      text: baseText,
      placeholderColor: theme.colors.textMuted,
    },
    disabled: {
      container: {
        ...baseContainer,
        borderColor: theme.colors.disabled,
        backgroundColor: theme.colors.background,
      },
      text: {
        ...baseText,
        color: theme.colors.textMuted,
      },
      placeholderColor: theme.colors.textMuted,
    },
  };
};

import React from "react";
import { Text as RNText, type TextStyle, type TextProps as RNTextProps } from "react-native";
import { useTheme } from "../../theme";
import type { AppColors } from "../../theme";

export type TextVariant =
  | "h1"
  | "h2"
  | "h3"
  | "title"
  | "body"
  | "bodySmall"
  | "caption"
  | "button";

export interface TextProps extends RNTextProps {
  children: React.ReactNode;
  variant?: TextVariant;
  color?: keyof AppColors;
  align?: "left" | "center" | "right";
  style?: TextStyle;
}

export const Text = ({
  children,
  variant = "body",
  color = "textPrimary",
  align = "left",
  style,
  ...rest
}: TextProps) => {
  const { theme } = useTheme();

  const typography = theme.typography[variant];
  const textColor = theme.colors[color];

  return (
    <RNText
      {...rest}
      style={[
        {
          fontSize: typography.fontSize,
          fontWeight: typography.fontWeight,
          lineHeight: typography.lineHeight,
          letterSpacing: typography.letterSpacing,
          color: textColor,
          textAlign: align,
        },
        style,
      ]}
    >
      {children}
    </RNText>
  );
};

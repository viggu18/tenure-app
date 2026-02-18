import React from "react";
import { View, type ViewStyle } from "react-native";
import { useTheme } from "../../theme";
import type { SpacingKey } from "../../theme";

export interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: SpacingKey;
  shadow?: boolean;
}

export const Card = ({
  children,
  style,
  padding = "md",
  shadow = true,
}: CardProps) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        {
          backgroundColor: theme.colors.card,
          borderRadius: theme.radius.lg,
          padding: theme.spacing[padding],
        },
        shadow ? theme.shadows.card : null,
        style,
      ]}
    >
      {children}
    </View>
  );
};

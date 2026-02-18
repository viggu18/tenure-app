import React from "react";
import { View, type ViewStyle } from "react-native";
import { useTheme } from "../../theme";
import { Text } from "./Text";

export interface FormErrorProps {
  message?: string;
  style?: ViewStyle;
}

export const FormError = ({ message, style }: FormErrorProps) => {
  const { theme } = useTheme();

  if (!message) return null;

  return (
    <View style={style}>
      <Text variant="caption" color="error" style={{ marginTop: theme.spacing.xs }}>
        {message}
      </Text>
    </View>
  );
};

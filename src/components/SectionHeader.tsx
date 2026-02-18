import React from "react";
import { View, type ViewStyle } from "react-native";
import { useTheme } from "../theme";
import { Text } from "../shared/components";

export const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => {
  const { theme } = useTheme();

  const wrapperStyle: ViewStyle = {
    marginBottom: theme.spacing.sm,
  };

  return (
    <View style={wrapperStyle}>
      <Text variant="title">{title}</Text>
      {subtitle ? (
        <Text variant="bodySmall" color="textSecondary" style={{ marginTop: theme.spacing.xs }}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
};

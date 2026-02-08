import React from "react";
import { View, StyleSheet, ViewProps } from "react-native";
import { theme } from "../theme/theme";

export const Card = ({ style, ...rest }: ViewProps) => {
  return <View style={[styles.card, style]} {...rest} />;
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow.card,
  },
});

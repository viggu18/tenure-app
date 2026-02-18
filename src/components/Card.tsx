import React, { useMemo } from "react";
import { View, StyleSheet, ViewProps } from "react-native";
import { useTheme } from "../theme";
import type { AppTheme } from "../theme";

export const Card = ({ style, ...rest }: ViewProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return <View style={[styles.card, style]} {...rest} />;
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadows.card,
  },
});

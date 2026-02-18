import React, { useMemo } from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";
import { useTheme } from "../theme";
import type { AppTheme } from "../theme";

export const Input = (props: TextInputProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return <TextInput placeholderTextColor={theme.colors.textMuted} style={styles.input} {...props} />;
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  input: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.textPrimary,
  },
});

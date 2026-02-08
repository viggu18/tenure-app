import React from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";
import { theme } from "../theme/theme";

export const Input = (props: TextInputProps) => {
  return <TextInput placeholderTextColor={theme.colors.muted} style={styles.input} {...props} />;
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    color: theme.colors.text,
  },
});

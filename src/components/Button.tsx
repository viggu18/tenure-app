import React, { useMemo } from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../theme";
import type { AppTheme } from "../theme";

type Props = {
  label: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "ghost";
};

export const Button = ({ label, onPress, variant = "primary" }: Props) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, variant === "ghost" && styles.textGhost]}>{label}</Text>
    </Pressable>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  base: {
    paddingVertical: 14,
    borderRadius: theme.radius.md,
    alignItems: "center",
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.primarySoft,
  },
  ghost: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  textGhost: {
    color: theme.colors.textPrimary,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
});

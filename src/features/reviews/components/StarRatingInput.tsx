import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  value: number;
  onChange: (rating: number) => void;
};

export const StarRatingInput: React.FC<Props> = ({ value, onChange }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.row}>
      {Array.from({ length: 5 }).map((_, index) => {
        const rating = index + 1;
        const active = rating <= value;
        return (
          <Pressable key={rating} onPress={() => onChange(rating)} style={styles.starButton}>
            <Text style={[styles.star, active && styles.starActive]}>{active ? "★" : "☆"}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  row: {
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  starButton: {
    padding: theme.spacing.sm,
  },
  star: {
    fontSize: 28,
    color: theme.colors.textMuted,
  },
  starActive: {
    color: theme.colors.accent,
  },
});

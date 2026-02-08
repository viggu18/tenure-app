import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../../theme/theme";

type Props = {
  value: number;
  onChange: (rating: number) => void;
};

export const StarRatingInput: React.FC<Props> = ({ value, onChange }) => {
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

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  starButton: {
    padding: theme.spacing.sm,
  },
  star: {
    fontSize: 28,
    color: theme.colors.muted,
  },
  starActive: {
    color: theme.colors.accent,
  },
});

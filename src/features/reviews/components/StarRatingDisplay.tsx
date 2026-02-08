import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../../theme/theme";

type Props = {
  value: number;
};

export const StarRatingDisplay: React.FC<Props> = ({ value }) => {
  return (
    <View style={styles.row}>
      {Array.from({ length: 5 }).map((_, index) => {
        const rating = index + 1;
        const active = rating <= Math.round(value);
        return (
          <Text key={rating} style={[styles.star, active && styles.starActive]}>
            {active ? "★" : "☆"}
          </Text>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  star: {
    fontSize: 16,
    color: theme.colors.muted,
  },
  starActive: {
    color: theme.colors.accent,
  },
});

import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  value: number;
};

export const StarRatingDisplay: React.FC<Props> = ({ value }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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

const createStyles = (theme: AppTheme) => StyleSheet.create({
  row: {
    flexDirection: "row",
  },
  star: {
    fontSize: 16,
    color: theme.colors.textMuted,
  },
  starActive: {
    color: theme.colors.accent,
  },
});

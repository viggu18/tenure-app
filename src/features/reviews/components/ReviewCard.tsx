import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Review } from "../types";
import { StarRatingDisplay } from "./StarRatingDisplay";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  review: Review;
};

export const ReviewCard: React.FC<Props> = ({ review }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const date = new Date(review.createdAt).toLocaleDateString();

  return (
    <View style={styles.card}>
      <StarRatingDisplay value={review.rating} />
      {review.comment ? <Text style={styles.comment}>{review.comment}</Text> : null}
      <Text style={styles.date}>{date}</Text>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  comment: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textPrimary,
  },
  date: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
    fontSize: 12,
  },
});

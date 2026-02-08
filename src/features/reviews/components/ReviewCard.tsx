import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Review } from "../types";
import { StarRatingDisplay } from "./StarRatingDisplay";
import { theme } from "../../../theme/theme";

type Props = {
  review: Review;
};

export const ReviewCard: React.FC<Props> = ({ review }) => {
  const date = new Date(review.createdAt).toLocaleDateString();

  return (
    <View style={styles.card}>
      <StarRatingDisplay value={review.rating} />
      {review.comment ? <Text style={styles.comment}>{review.comment}</Text> : null}
      <Text style={styles.date}>{date}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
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
    color: theme.colors.text,
  },
  date: {
    marginTop: theme.spacing.sm,
    color: theme.colors.muted,
    fontSize: 12,
  },
});

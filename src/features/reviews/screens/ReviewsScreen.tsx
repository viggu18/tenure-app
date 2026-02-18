import React, { useMemo } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Companion = {
  id: string;
  name: string;
  age: number;
  rate: number;
};

type Review = {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
};

type ReviewsScreenProps = {
  route: {
    params: {
      companion: Companion;
    };
  };
};

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    userName: "Karthik",
    rating: 5,
    comment: "Very friendly and punctual. The whole experience felt smooth and safe.",
    date: "12 Feb 2026",
  },
  {
    id: "r2",
    userName: "Nisha",
    rating: 4,
    comment: "Great conversation and vibe. Would book again for weekend plans.",
    date: "10 Feb 2026",
  },
  {
    id: "r3",
    userName: "Rahul",
    rating: 5,
    comment: "Super organized and helpful with planning. Highly recommended.",
    date: "08 Feb 2026",
  },
  {
    id: "r4",
    userName: "Sneha",
    rating: 4,
    comment: "Good communication and easy coordination from start to finish.",
    date: "06 Feb 2026",
  },
  {
    id: "r5",
    userName: "Arvind",
    rating: 3,
    comment: "Overall decent experience, but there was a slight delay in arrival.",
    date: "02 Feb 2026",
  },
  {
    id: "r6",
    userName: "Maya",
    rating: 5,
    comment: "Excellent energy and very respectful throughout. Loved the session.",
    date: "31 Jan 2026",
  },
];

const MAX_STARS = 5;

export const ReviewsScreen = ({ route }: ReviewsScreenProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const reviews = MOCK_REVIEWS;
  const totalReviews = reviews.length;
  const averageRating =
    totalReviews > 0
      ? reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews
      : 0;

  const ratingBreakdown = useMemo(
    () =>
      [5, 4, 3, 2, 1].map((star) => {
        const count = reviews.filter((item) => item.rating === star).length;
        const percentage = totalReviews > 0 ? count / totalReviews : 0;
        return { star, count, percentage };
      }),
    [reviews, totalReviews],
  );

  const renderStars = (rating: number) => {
    return (
      <View style={styles.starsRow}>
        {Array.from({ length: MAX_STARS }, (_, idx) => {
          const filled = idx < rating;
          return (
            <Text
              key={`star-${idx}`}
              variant="caption"
              color={filled ? "primary" : "textMuted"}
            >
              ★
            </Text>
          );
        })}
      </View>
    );
  };

  const companionName = route.params?.companion?.name ?? "Companion";

  return (
    <Screen safe scroll>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h2">Reviews</Text>
          <Text variant="bodySmall" color="textSecondary">
            What people are saying about {companionName}
          </Text>
        </View>

        <Card shadow style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <Text variant="h1" color="primary">
              {averageRating.toFixed(1)}
            </Text>
            <View>
              {renderStars(Math.round(averageRating))}
              <Text variant="caption" color="textSecondary" style={styles.summaryCount}>
                {totalReviews} reviews
              </Text>
            </View>
          </View>

          <View style={styles.breakdownWrap}>
            {ratingBreakdown.map((item) => (
              <View key={`breakdown-${item.star}`} style={styles.breakdownRow}>
                <Text variant="caption" color="textSecondary">
                  {item.star}★
                </Text>
                <View style={styles.breakdownTrack}>
                  <View
                    style={[
                      styles.breakdownFill,
                      { width: `${item.percentage * 100}%` },
                    ]}
                  />
                </View>
                <Text variant="caption" color="textMuted">
                  {item.count}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <FlatList
          data={reviews}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.reviewList}
          renderItem={({ item }) => (
            <Card shadow style={styles.reviewCard}>
              <View style={styles.reviewTop}>
                <View>
                  <Text variant="title">{item.userName}</Text>
                  <Text variant="caption" color="textMuted" style={styles.reviewDate}>
                    {item.date}
                  </Text>
                </View>
                {renderStars(item.rating)}
              </View>
              <Text variant="bodySmall" color="textSecondary" style={styles.reviewComment}>
                {item.comment}
              </Text>
            </Card>
          )}
        />
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.xs,
    },
    summaryCard: {
      marginBottom: theme.spacing.lg,
    },
    summaryTop: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.md,
      marginBottom: theme.spacing.md,
    },
    summaryCount: {
      marginTop: theme.spacing.xs,
    },
    starsRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
    },
    breakdownWrap: {
      gap: theme.spacing.sm,
    },
    breakdownRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
    },
    breakdownTrack: {
      flex: 1,
      height: theme.spacing.xs,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.border,
      overflow: "hidden",
    },
    breakdownFill: {
      height: "100%",
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
    },
    reviewList: {
      gap: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    reviewCard: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    reviewTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      gap: theme.spacing.sm,
    },
    reviewDate: {
      marginTop: theme.spacing.xs,
    },
    reviewComment: {
      marginTop: theme.spacing.sm,
    },
  });

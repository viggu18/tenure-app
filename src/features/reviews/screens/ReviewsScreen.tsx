import React, { useMemo } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useReviews } from "../useReviews";
import { ReviewCard } from "../components/ReviewCard";
import { StarRatingDisplay } from "../components/StarRatingDisplay";
import { theme } from "../../../theme/theme";

export const ReviewsScreen: React.FC<any> = ({ route }) => {
  const { userId } = route.params;
  const { reviews, total, isLoading, isRefreshing, loadMore, refresh } = useReviews(userId);

  const avgRating = useMemo(() => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, item) => acc + item.rating, 0);
    return sum / reviews.length;
  }, [reviews]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reviews</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryValue}>{avgRating.toFixed(1)}</Text>
        <StarRatingDisplay value={avgRating} />
        <Text style={styles.summarySub}>{total} reviews</Text>
      </View>

      <FlatList
        data={reviews}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshing={isRefreshing}
        onRefresh={refresh}
        onEndReached={loadMore}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>{isLoading ? "Loading..." : "No reviews yet"}</Text>
          </View>
        }
        renderItem={({ item }) => <ReviewCard review={item} />}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  summary: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: 4,
  },
  summarySub: {
    color: theme.colors.muted,
    marginTop: theme.spacing.sm,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  empty: {
    alignItems: "center",
    marginTop: theme.spacing.lg,
  },
  emptyText: {
    color: theme.colors.muted,
  },
});

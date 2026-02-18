import React, { useCallback, useMemo } from "react";
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { CompanionCard } from "./components/CompanionCard";
import { useDiscovery } from "./useDiscovery";
import { DiscoveryResult } from "./types";
import { useTheme } from "../../theme";
import type { AppTheme } from "../../theme";

export const DiscoveryScreen: React.FC<any> = ({ navigation }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { items, isLoading, isRefreshing, isLoadingMore, error, refresh, loadMore } = useDiscovery();

  const keyExtractor = useCallback((item: DiscoveryResult) => item.id, []);

  const onPressCard = useCallback(
    (item: DiscoveryResult) => {
      navigation.navigate("CompanionProfile", {
        userId: item.userId,
        ratingAvg: item.ratingAvg,
        ratingCount: item.ratingCount,
      });
    },
    [navigation]
  );

  const renderItem = useCallback(
    ({ item }: { item: DiscoveryResult }) => (
      <Pressable onPress={() => onPressCard(item)}>
        <CompanionCard item={item} />
      </Pressable>
    ),
    [onPressCard]
  );

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={styles.loadingText}>Loading companions...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Discover</Text>
        <Pressable style={styles.filterButton}>
          <Text style={styles.filterText}>Filters</Text>
        </Pressable>
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      <FlatList
        data={items}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshing={isRefreshing}
        onRefresh={refresh}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No companions found</Text>
            <Text style={styles.emptySubtitle}>Try adjusting filters or location.</Text>
          </View>
        }
        ListFooterComponent={
          isLoadingMore ? (
            <View style={styles.footer}>
              <ActivityIndicator color={theme.colors.primary} />
            </View>
          ) : null
        }
      />
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.lg,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  filterButton: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
  },
  filterText: {
    color: theme.colors.textPrimary,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  center: {
    flex: 1,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
  },
  emptyState: {
    alignItems: "center",
    marginTop: theme.spacing.xl,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  emptySubtitle: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
  },
  footer: {
    paddingVertical: theme.spacing.md,
  },
  errorText: {
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
});

import React, { useMemo } from "react";
import { FlatList, StyleSheet, View, Text, ActivityIndicator } from "react-native";
import { Payment, Payout } from "../types";
import { TransactionItem } from "./TransactionItem";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  type: "payment" | "payout";
  items: Array<Payment | Payout>;
  onEndReached: () => void;
  refreshing: boolean;
  onRefresh: () => void;
  loadingMore?: boolean;
};

export const TransactionList: React.FC<Props> = ({
  type,
  items,
  onEndReached,
  refreshing,
  onRefresh,
  loadingMore,
}) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.content}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.4}
      refreshing={refreshing}
      onRefresh={onRefresh}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No transactions yet</Text>
        </View>
      }
      renderItem={({ item }) => (
        <TransactionItem
          type={type}
          amount={Number(item.amount)}
          currency={item.currency}
          status={item.status}
          createdAt={item.createdAt}
          bookingId={item.bookingId}
        />
      )}
      ListFooterComponent={
        loadingMore ? (
          <View style={styles.footer}>
            <ActivityIndicator color={theme.colors.primary} />
          </View>
        ) : null
      }
    />
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  content: {
    paddingBottom: theme.spacing.xl,
  },
  empty: {
    alignItems: "center",
    marginTop: theme.spacing.lg,
  },
  emptyText: {
    color: theme.colors.textMuted,
  },
  footer: {
    paddingVertical: theme.spacing.md,
  },
});

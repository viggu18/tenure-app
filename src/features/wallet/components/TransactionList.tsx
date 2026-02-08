import React from "react";
import { FlatList, StyleSheet, View, Text, ActivityIndicator } from "react-native";
import { Payment, Payout } from "../types";
import { TransactionItem } from "./TransactionItem";
import { theme } from "../../../theme/theme";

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

const styles = StyleSheet.create({
  content: {
    paddingBottom: theme.spacing.xl,
  },
  empty: {
    alignItems: "center",
    marginTop: theme.spacing.lg,
  },
  emptyText: {
    color: theme.colors.muted,
  },
  footer: {
    paddingVertical: theme.spacing.md,
  },
});

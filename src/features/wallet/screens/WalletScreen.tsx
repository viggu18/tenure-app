import React, { useState, useMemo } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { BalanceCard } from "../components/BalanceCard";
import { TransactionList } from "../components/TransactionList";
import { useWallet } from "../useWallet";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

export const WalletScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [tab, setTab] = useState<"payments" | "payouts">("payments");
  const {
    wallet,
    payments,
    payouts,
    isLoading,
    isRefreshing,
    error,
    refresh,
    loadMorePayments,
    loadMorePayouts,
  } = useWallet();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wallet</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <BalanceCard wallet={wallet} />

      <View style={styles.tabs}>
        <Pressable
          style={[styles.tab, tab === "payments" && styles.activeTab]}
          onPress={() => setTab("payments")}
        >
          <Text style={[styles.tabText, tab === "payments" && styles.activeTabText]}>Payments</Text>
        </Pressable>
        <Pressable
          style={[styles.tab, tab === "payouts" && styles.activeTab]}
          onPress={() => setTab("payouts")}
        >
          <Text style={[styles.tabText, tab === "payouts" && styles.activeTabText]}>Payouts</Text>
        </Pressable>
      </View>

      {tab === "payments" ? (
        <TransactionList
          type="payment"
          items={payments}
          onEndReached={loadMorePayments}
          refreshing={isRefreshing}
          onRefresh={refresh}
          loadingMore={isLoading && payments.length > 0}
        />
      ) : (
        <TransactionList
          type="payout"
          items={payouts}
          onEndReached={loadMorePayouts}
          refreshing={isRefreshing}
          onRefresh={refresh}
          loadingMore={isLoading && payouts.length > 0}
        />
      )}
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  tabs: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    overflow: "hidden",
    marginBottom: theme.spacing.md,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: "center",
    backgroundColor: theme.colors.surface,
  },
  activeTab: {
    backgroundColor: theme.colors.primarySoft,
  },
  tabText: {
    color: theme.colors.textMuted,
  },
  activeTabText: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  error: {
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
});

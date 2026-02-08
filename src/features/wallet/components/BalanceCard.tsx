import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Wallet } from "../types";
import { theme } from "../../../theme/theme";

type Props = {
  wallet: Wallet | null;
};

export const BalanceCard: React.FC<Props> = ({ wallet }) => {
  if (!wallet) return null;

  return (
    <View style={styles.card}>
      <Text style={styles.label}>Available balance</Text>
      <Text style={styles.amount}>{wallet.currency} {wallet.balance.toFixed(2)}</Text>
      <Text style={styles.locked}>Locked: {wallet.currency} {wallet.lockedBalance.toFixed(2)}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  label: {
    color: theme.colors.muted,
    marginBottom: theme.spacing.sm,
  },
  amount: {
    fontSize: 26,
    fontWeight: "700",
    color: theme.colors.text,
  },
  locked: {
    marginTop: theme.spacing.sm,
    color: theme.colors.muted,
  },
});

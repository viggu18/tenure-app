import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Card } from "../../components/Card";
import { theme } from "../../theme/theme";

export const WalletScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Wallet</Text>
      <Card style={{ gap: 12 }}>
        <Text style={styles.balance}>$420.00</Text>
        <Text style={styles.meta}>Available balance</Text>
        <Text style={styles.meta}>Last payout: $120.00</Text>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    color: theme.colors.text,
  },
  balance: {
    fontSize: 32,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  meta: {
    color: theme.colors.muted,
  },
});

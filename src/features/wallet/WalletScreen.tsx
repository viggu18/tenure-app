import React, { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Card } from "../../components/Card";
import { useTheme } from "../../theme";
import type { AppTheme } from "../../theme";

export const WalletScreen = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 12,
    color: theme.colors.textPrimary,
  },
  balance: {
    fontSize: 32,
    fontWeight: "800",
    color: theme.colors.primary,
  },
  meta: {
    color: theme.colors.textMuted,
  },
});

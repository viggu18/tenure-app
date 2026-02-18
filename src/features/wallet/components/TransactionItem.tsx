import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

export type TransactionItemProps = {
  type: "payment" | "payout";
  amount: number;
  currency: string;
  status: string;
  createdAt: string;
  bookingId: string;
};

export const TransactionItem: React.FC<TransactionItemProps> = ({
  type,
  amount,
  currency,
  status,
  createdAt,
  bookingId,
}) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const isPayout = type === "payout";
  const date = new Date(createdAt).toLocaleDateString();
  const sign = isPayout ? "+" : "-";

  return (
    <View style={styles.row}>
      <View style={styles.main}>
        <Text style={styles.booking}>Booking {bookingId.slice(0, 6)}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>
      <View style={styles.meta}>
        <Text style={[styles.amount, isPayout ? styles.amountGreen : styles.amountRed]}>
          {sign}{currency} {amount.toFixed(2)}
        </Text>
        <Text style={styles.status}>{status}</Text>
      </View>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  row: {
    padding: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    marginBottom: theme.spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  main: {
    flex: 1,
  },
  booking: {
    fontWeight: "600",
    color: theme.colors.textPrimary,
  },
  date: {
    marginTop: 4,
    color: theme.colors.textMuted,
  },
  meta: {
    alignItems: "flex-end",
  },
  amount: {
    fontWeight: "700",
  },
  amountGreen: {
    color: theme.colors.success,
  },
  amountRed: {
    color: theme.colors.error,
  },
  status: {
    marginTop: 4,
    color: theme.colors.textMuted,
    fontSize: 12,
  },
});

import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { theme } from "../../../theme/theme";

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

const styles = StyleSheet.create({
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
    color: theme.colors.text,
  },
  date: {
    marginTop: 4,
    color: theme.colors.muted,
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
    color: theme.colors.danger,
  },
  status: {
    marginTop: 4,
    color: theme.colors.muted,
    fontSize: 12,
  },
});

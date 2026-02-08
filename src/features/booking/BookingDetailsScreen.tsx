import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../theme/theme";

export const BookingDetailsScreen: React.FC<any> = ({ route, navigation }) => {
  const { booking } = route.params ?? {};
  const status = booking?.status ?? "";
  const hasReviewed = booking?.hasReviewed ?? false;

  const canReview = status === "COMPLETED" && !hasReviewed;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking</Text>
      <Text style={styles.label}>Status</Text>
      <Text style={styles.value}>{status}</Text>

      {canReview && (
        <Pressable
          style={styles.button}
          onPress={() => navigation.navigate("LeaveReview", { bookingId: booking.id })}
        >
          <Text style={styles.buttonText}>Leave Review</Text>
        </Pressable>
      )}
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
  label: {
    color: theme.colors.muted,
  },
  value: {
    marginTop: 4,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});

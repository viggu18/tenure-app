import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { StarRatingDisplay } from "../../reviews/components/StarRatingDisplay";
import { theme } from "../../../theme/theme";

export const CompanionProfileScreen: React.FC<any> = ({ route, navigation }) => {
  const { userId, ratingAvg = 0, ratingCount = 0 } = route.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Companion</Text>

      <View style={styles.summary}>
        <Text style={styles.summaryValue}>{ratingAvg.toFixed(1)}</Text>
        <StarRatingDisplay value={ratingAvg} />
        <Text style={styles.summarySub}>{ratingCount} reviews</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate("Reviews", { userId })}
      >
        <Text style={styles.buttonText}>View Reviews</Text>
      </Pressable>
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
  summary: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    alignItems: "center",
  },
  summaryValue: {
    fontSize: 28,
    fontWeight: "700",
    color: theme.colors.text,
  },
  summarySub: {
    marginTop: theme.spacing.sm,
    color: theme.colors.muted,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});

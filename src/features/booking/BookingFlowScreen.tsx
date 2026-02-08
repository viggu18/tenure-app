import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { theme } from "../../theme/theme";

export const BookingFlowScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Booking Flow</Text>
      <Card style={{ gap: 12 }}>
        <Text style={styles.label}>Step 1</Text>
        <Text style={styles.value}>Choose a companion</Text>
        <Text style={styles.label}>Step 2</Text>
        <Text style={styles.value}>Pick time and location</Text>
        <Text style={styles.label}>Step 3</Text>
        <Text style={styles.value}>Confirm & pay</Text>
        <Button label="Start Booking" onPress={() => {}} />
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
  label: {
    color: theme.colors.muted,
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.text,
  },
});

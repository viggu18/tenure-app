import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Card } from "../../components/Card";
import { Button } from "../../components/Button";
import { theme } from "../../theme/theme";

export const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>
      <Card style={{ gap: 12 }}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>Alex Morgan</Text>
        <Text style={styles.label}>Status</Text>
        <Text style={styles.value}>Verified Explorer</Text>
        <Button label="Edit Profile" onPress={() => {}} />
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

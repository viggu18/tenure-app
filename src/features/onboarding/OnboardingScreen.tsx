import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Button } from "../../components/Button";
import { theme } from "../../theme/theme";

export const OnboardingScreen = ({ navigation }: { navigation: any }) => {
  return (
    <LinearGradient colors={["#F5F3EF", "#E8F0EA"]} style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.title}>Find your next companion</Text>
        <Text style={styles.subtitle}>
          Book verified companions for cafes, events, travel, and more. Safety-first, always.
        </Text>
      </View>
      <View style={styles.actions}>
        <Button label="Get Started" onPress={() => navigation.replace("Main")} />
        <Button label="I’m already a member" variant="ghost" onPress={() => navigation.replace("Main")} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    justifyContent: "space-between",
  },
  hero: {
    marginTop: 80,
  },
  title: {
    fontSize: 36,
    fontWeight: "800",
    color: theme.colors.text,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.muted,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
});

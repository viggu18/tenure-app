import React, { useMemo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Button } from "../../components/Button";
import { useTheme } from "../../theme";
import type { AppTheme } from "../../theme";

export const OnboardingScreen = ({ navigation }: { navigation: any }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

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

const createStyles = (theme: AppTheme) => StyleSheet.create({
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
    color: theme.colors.textPrimary,
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    color: theme.colors.textMuted,
    lineHeight: 24,
  },
  actions: {
    gap: 12,
  },
});

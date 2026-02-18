import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  onPress: () => void;
};

export const SosButton: React.FC<Props> = ({ onPress }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.label}>SOS</Text>
      </Pressable>
      <Text style={styles.helper}>Press to alert our safety team</Text>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  button: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.error,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  label: {
    color: "white",
    fontSize: 24,
    fontWeight: "700",
  },
  helper: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
  },
});

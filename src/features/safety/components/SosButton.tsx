import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { theme } from "../../../theme/theme";

type Props = {
  onPress: () => void;
};

export const SosButton: React.FC<Props> = ({ onPress }) => {
  return (
    <View style={styles.container}>
      <Pressable style={styles.button} onPress={onPress}>
        <Text style={styles.label}>SOS</Text>
      </Pressable>
      <Text style={styles.helper}>Press to alert our safety team</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  button: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: theme.colors.danger,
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
    color: theme.colors.muted,
  },
});

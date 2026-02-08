import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { theme } from "../../../theme/theme";

type Props = {
  value: string;
  onChange: (value: string) => void;
  currency?: string;
};

export const RateInput: React.FC<Props> = ({ value, onChange, currency = "USD" }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Hourly rate</Text>
      <View style={styles.row}>
        <Text style={styles.currency}>{currency}</Text>
        <TextInput
          value={value}
          onChangeText={onChange}
          keyboardType="numeric"
          placeholder="0"
          style={styles.input}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  label: {
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.sm,
  },
  currency: {
    color: theme.colors.muted,
    marginRight: theme.spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    color: theme.colors.text,
  },
});

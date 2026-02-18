import React, { useState, useMemo } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

export type ContactInput = {
  name: string;
  phone: string;
  relationship?: string;
  isPrimary?: boolean;
};

type Props = {
  onSubmit: (input: ContactInput) => void;
};

export const EmergencyContactForm: React.FC<Props> = ({ onSubmit }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("");

  const canSave = name.trim().length > 0 && phone.trim().length > 0;

  const handleSubmit = () => {
    if (!canSave) return;
    onSubmit({ name: name.trim(), phone: phone.trim(), relationship: relationship.trim() || undefined, isPrimary: false });
    setName("");
    setPhone("");
    setRelationship("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Name</Text>
      <TextInput value={name} onChangeText={setName} style={styles.input} placeholder="Contact name" />

      <Text style={styles.label}>Phone</Text>
      <TextInput value={phone} onChangeText={setPhone} style={styles.input} placeholder="+1 555 000" />

      <Text style={styles.label}>Relationship</Text>
      <TextInput value={relationship} onChangeText={setRelationship} style={styles.input} placeholder="Friend" />

      <Pressable style={[styles.button, !canSave && styles.buttonDisabled]} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Contact</Text>
      </Pressable>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    marginTop: theme.spacing.md,
  },
  label: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
});

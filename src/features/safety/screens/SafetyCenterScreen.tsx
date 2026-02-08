import React, { useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from "react-native";
import { SosButton } from "../components/SosButton";
import { EmergencyContactForm } from "../components/EmergencyContactForm";
import { EmergencyContactItem } from "../components/EmergencyContactItem";
import { useSafety } from "../useSafety";
import { theme } from "../../../theme/theme";

export const SafetyCenterScreen: React.FC = () => {
  const { contacts, isLoading, error, saveContact, removeContact, sendSos } = useSafety();
  const [sending, setSending] = useState(false);

  const onSos = async () => {
    setSending(true);
    try {
      await sendSos();
    } finally {
      setSending(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Safety Center</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <SosButton onPress={onSos} />
      {sending ? <ActivityIndicator color={theme.colors.primary} /> : null}

      <Text style={styles.section}>Emergency contacts</Text>
      {isLoading ? (
        <ActivityIndicator color={theme.colors.primary} />
      ) : (
        <View>
          {contacts.map((contact) => (
            <EmergencyContactItem key={contact.id} contact={contact} onDelete={removeContact} />
          ))}
          {contacts.length === 0 ? <Text style={styles.empty}>No contacts yet</Text> : null}
        </View>
      )}

      <EmergencyContactForm onSubmit={saveContact} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  section: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  empty: {
    color: theme.colors.muted,
    marginBottom: theme.spacing.sm,
  },
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.sm,
  },
});

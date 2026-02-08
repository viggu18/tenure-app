import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { EmergencyContact } from "../types";
import { theme } from "../../../theme/theme";

type Props = {
  contact: EmergencyContact;
  onDelete: (id: string) => void;
};

export const EmergencyContactItem: React.FC<Props> = ({ contact, onDelete }) => {
  return (
    <View style={styles.row}>
      <View style={styles.main}>
        <Text style={styles.name}>{contact.name}</Text>
        <Text style={styles.meta}>{contact.phone} {contact.relationship ? `· ${contact.relationship}` : ""}</Text>
      </View>
      <Pressable onPress={() => onDelete(contact.id)}>
        <Text style={styles.remove}>Remove</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  main: {
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  name: {
    fontWeight: "600",
    color: theme.colors.text,
  },
  meta: {
    marginTop: 4,
    color: theme.colors.muted,
  },
  remove: {
    color: theme.colors.danger,
    fontWeight: "600",
  },
});

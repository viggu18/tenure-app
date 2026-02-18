import React, { useMemo } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { Button, Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type SafetyCenterScreenProps = {
  navigation: {
    navigate: (screen: string) => void;
  };
};

const SAFETY_TIPS = [
  "Meet in public places",
  "Share plans with trusted contacts",
  "Avoid cash transactions outside app",
  "Report suspicious behavior",
] as const;

const MOCK_CONTACTS = [
  { id: "c1", name: "Anita", relation: "Sister" },
  { id: "c2", name: "Ravi", relation: "Friend" },
] as const;

export const SafetyCenterScreen = ({ navigation }: SafetyCenterScreenProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <Screen safe scroll>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h2">Safety Center</Text>
          <Text variant="bodySmall" color="textSecondary">
            Your safety is our priority
          </Text>
        </View>

        <Card shadow style={styles.emergencyCard}>
          <Text variant="title">Emergency Assistance</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.sectionDescription}>
            If you feel unsafe, use S.O.S to alert support and initiate emergency steps.
          </Text>
          <Button
            title="S.O.S"
            variant="danger"
            fullWidth
            onPress={() => {
              console.log("Emergency assistance triggered");
            }}
          />
        </Card>

        <Card shadow style={styles.sectionCard}>
          <Pressable style={styles.actionRow} onPress={() => navigation.navigate("ReportUser")}> 
            <View style={styles.actionCopy}>
              <Text variant="title">Report a User</Text>
              <Text variant="bodySmall" color="textSecondary">
                Report inappropriate behavior or safety concerns.
              </Text>
            </View>
            <Text variant="button" color="primary">Open</Text>
          </Pressable>

          <View style={styles.divider} />

          <Pressable style={styles.actionRow} onPress={() => navigation.navigate("BlockUser")}> 
            <View style={styles.actionCopy}>
              <Text variant="title">Blocked Users</Text>
              <Text variant="bodySmall" color="textSecondary">
                Review and manage users you have blocked.
              </Text>
            </View>
            <Text variant="button" color="primary">Open</Text>
          </Pressable>
        </Card>

        <Card shadow style={styles.sectionCard}>
          <Text variant="title">Safety Tips</Text>
          <View style={styles.tipsWrap}>
            {SAFETY_TIPS.map((tip) => (
              <View key={tip} style={styles.tipRow}>
                <View style={styles.bullet} />
                <Text variant="bodySmall" color="textSecondary" style={styles.tipText}>
                  {tip}
                </Text>
              </View>
            ))}
          </View>
        </Card>

        <Card shadow style={styles.sectionCard}>
          <Text variant="title">Emergency Contacts</Text>
          <View style={styles.contactsWrap}>
            {MOCK_CONTACTS.map((contact) => (
              <View key={contact.id} style={styles.contactRow}>
                <Text variant="body">{contact.name}</Text>
                <Text variant="caption" color="textSecondary">
                  {contact.relation}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.addButtonWrap}>
            <Button
              title="Add Contact"
              variant="outline"
              fullWidth
              onPress={() => {
                console.log("Add emergency contact");
              }}
            />
          </View>
        </Card>
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      gap: theme.spacing.lg,
    },
    header: {
      gap: theme.spacing.xs,
    },
    emergencyCard: {
      borderWidth: 1,
      borderColor: theme.colors.error,
      backgroundColor: theme.colors.card,
    },
    sectionCard: {
      gap: theme.spacing.md,
    },
    sectionDescription: {
      marginTop: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
    },
    actionRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.md,
    },
    actionCopy: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    divider: {
      height: 1,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.xs,
    },
    tipsWrap: {
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    tipRow: {
      flexDirection: "row",
      alignItems: "flex-start",
      gap: theme.spacing.sm,
    },
    bullet: {
      width: theme.spacing.xs,
      height: theme.spacing.xs,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
      marginTop: theme.spacing.xs,
    },
    tipText: {
      flex: 1,
    },
    contactsWrap: {
      gap: theme.spacing.sm,
      marginTop: theme.spacing.xs,
    },
    contactRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.md,
      backgroundColor: theme.colors.surface,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    addButtonWrap: {
      marginTop: theme.spacing.sm,
    },
  });

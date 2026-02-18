import React, { useMemo } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { ChatPreview } from "../types";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  preview: ChatPreview;
};

export const ChatPreviewCard: React.FC<Props> = ({ preview }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <View style={styles.card}>
      <Image
        source={preview.avatarUrl ? { uri: preview.avatarUrl } : require("../../../../assets/icon.png")}
        style={styles.avatar}
      />
      <View style={styles.body}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{preview.name}</Text>
          {preview.unreadCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{preview.unreadCount}</Text>
            </View>
          )}
        </View>
        <Text style={styles.message} numberOfLines={1}>{preview.lastMessage ?? "Start a conversation"}</Text>
      </View>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.md,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: theme.colors.primarySoft,
    marginRight: theme.spacing.md,
  },
  body: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.textPrimary,
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  message: {
    marginTop: 4,
    color: theme.colors.textMuted,
  },
  badge: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "600",
  },
});

import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";
import { Message } from "../types";

type Props = {
  message: Message;
  isOwn: boolean;
};

export const MessageBubble: React.FC<Props> = ({ message, isOwn }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const createdAt = new Date(message.createdAt);
  const timeLabel = `${createdAt.getHours().toString().padStart(2, "0")}:${createdAt
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;

  return (
    <View style={[styles.row, isOwn ? styles.rowEnd : styles.rowStart]}>
      <View style={[styles.bubble, isOwn ? styles.ownBubble : styles.otherBubble]}>
        <Text style={[styles.body, isOwn ? styles.ownText : styles.otherText]}>{message.body}</Text>
        <Text style={[styles.time, isOwn ? styles.ownTime : styles.otherTime]}>{timeLabel}</Text>
      </View>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  row: {
    marginBottom: theme.spacing.sm,
    flexDirection: "row",
  },
  rowStart: {
    justifyContent: "flex-start",
  },
  rowEnd: {
    justifyContent: "flex-end",
  },
  bubble: {
    maxWidth: "75%",
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
  },
  ownBubble: {
    backgroundColor: theme.colors.primary,
  },
  otherBubble: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  body: {
    fontSize: 15,
  },
  ownText: {
    color: "white",
  },
  otherText: {
    color: theme.colors.textPrimary,
  },
  time: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: "flex-end",
  },
  ownTime: {
    color: "#E7F2EE",
  },
  otherTime: {
    color: theme.colors.textMuted,
  },
});

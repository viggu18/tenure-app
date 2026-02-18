import React, { useEffect, useState, useMemo } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { useTheme } from "../../theme";
import type { AppTheme } from "../../theme";
import { useSocket } from "../../hooks/useSocket";

const SOCKET_URL = "ws://localhost:4000/ws";

type Message = { id: string; body: string; senderId: string };

export const ChatScreen = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const { send, status, lastMessage } = useSocket(SOCKET_URL, "demo-token");
  const bookingId = "demo-booking";

  useEffect(() => {
    send({ type: "join", bookingId });
  }, [send]);

  useEffect(() => {
    if (!lastMessage) return;
    if (lastMessage.type === "message") {
      const payload = lastMessage.payload as {
        id: string;
        body: string;
        senderId: string;
      };
      setMessages((prev) => [payload, ...prev]);
    }
  }, [lastMessage]);

  const handleSend = () => {
    if (!text.trim()) return;
    send({ type: "message", bookingId, body: text });
    setText("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat</Text>
      <Text style={styles.status}>Socket: {status}</Text>
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ gap: 8 }}
        renderItem={({ item }) => (
          <View style={styles.bubble}>
            <Text style={styles.body}>{item.body}</Text>
          </View>
        )}
      />
      <View style={styles.row}>
        <Input
          value={text}
          onChangeText={setText}
          placeholder="Type a message"
          style={{ flex: 1 }}
        />
        <Button label="Send" onPress={handleSend} />
      </View>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
  },
  status: {
    color: theme.colors.textMuted,
  },
  bubble: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.sm,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  body: {
    color: theme.colors.textPrimary,
  },
  row: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
});

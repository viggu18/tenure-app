import React, { useEffect, useMemo, useRef } from "react";
import { FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../auth/AuthProvider";
import { useChatRoom } from "../useChatRoom";
import { Message } from "../types";
import { MessageBubble } from "../components/MessageBubble";
import { ChatInput } from "../components/ChatInput";
import { theme } from "../../../theme/theme";

export const ChatRoomScreen: React.FC<any> = ({ route }) => {
  const { bookingId } = route.params;
  const { user } = useAuth();
  const listRef = useRef<FlatList<Message>>(null);

  const { messages, isLoading, sendMessage, loadMore, onScrollToBottom } = useChatRoom(
    bookingId,
    user?.id ?? ""
  );

  useEffect(() => {
    if (messages.length > 0) {
      listRef.current?.scrollToEnd({ animated: true });
    }
  }, [messages.length]);

  const data = useMemo(() => messages, [messages]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={80}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Chat</Text>
      </View>

      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MessageBubble message={item} isOwn={item.senderId === user?.id} />
        )}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.2}
        onScrollEndDrag={onScrollToBottom}
        ListEmptyComponent={
          <View style={styles.empty}>
            {isLoading ? <Text style={styles.emptyText}>Loading...</Text> : <Text style={styles.emptyText}>Say hello</Text>}
          </View>
        }
      />

      <ChatInput onSend={sendMessage} />
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.surface,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text,
  },
  listContent: {
    padding: theme.spacing.lg,
  },
  empty: {
    alignItems: "center",
    marginTop: theme.spacing.lg,
  },
  emptyText: {
    color: theme.colors.muted,
  },
});

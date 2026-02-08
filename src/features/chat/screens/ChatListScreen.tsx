import React, { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "../../auth/AuthProvider";
import { useChatList, BookingSummary } from "../useChatList";
import { ChatPreviewCard } from "../components/ChatPreviewCard";
import { theme } from "../../../theme/theme";

export const ChatListScreen: React.FC<any> = ({ navigation }) => {
  const { user } = useAuth();

  const bookings = useMemo<BookingSummary[]>(() => [], []);
  const previews = useChatList(bookings, user?.id ?? "");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chats</Text>
      <FlatList
        data={previews}
        keyExtractor={(item) => item.bookingId}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No conversations yet</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable onPress={() => navigation.navigate("ChatRoom", { bookingId: item.bookingId })}>
            <ChatPreviewCard preview={item} />
          </Pressable>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: theme.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  empty: {
    alignItems: "center",
    marginTop: theme.spacing.xl,
  },
  emptyText: {
    color: theme.colors.muted,
  },
});

import React, { useEffect, useMemo, useRef } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type OpenChatWith = {
  id: string;
  name: string;
  age: number;
  rate: number;
};

type ChatPreview = {
  id: string;
  companionId: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  unreadCount: number;
};

type ChatListScreenProps = {
  navigation: {
    navigate: (screen: string, params?: Record<string, unknown>) => void;
  };
  route?: {
    params?: {
      openChatWith?: OpenChatWith;
    };
  };
};

const MOCK_CHATS: ChatPreview[] = [
  {
    id: "chat_1",
    companionId: "cmp_01",
    name: "Aanya",
    lastMessage: "Reached the venue. See you in 10 mins.",
    timestamp: "10:42 AM",
    unreadCount: 2,
  },
  {
    id: "chat_2",
    companionId: "cmp_02",
    name: "Rohan",
    lastMessage: "Let us lock the timing for tomorrow.",
    timestamp: "Yesterday",
    unreadCount: 0,
  },
  {
    id: "chat_3",
    companionId: "cmp_03",
    name: "Diya",
    lastMessage: "Thanks for the booking.",
    timestamp: "Mon",
    unreadCount: 1,
  },
  {
    id: "chat_4",
    companionId: "cmp_04",
    name: "Meera",
    lastMessage: "I shared a few options nearby.",
    timestamp: "Sun",
    unreadCount: 0,
  },
  {
    id: "chat_5",
    companionId: "cmp_05",
    name: "Arjun",
    lastMessage: "Perfect, confirmed.",
    timestamp: "Sat",
    unreadCount: 0,
  },
];

export const ChatListScreen = ({ navigation, route }: ChatListScreenProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const autoOpenedRef = useRef(false);

  const openChatWith = route?.params?.openChatWith;

  const chats = useMemo(() => {
    if (!openChatWith) {
      return MOCK_CHATS;
    }

    const existingIndex = MOCK_CHATS.findIndex(
      (chat) => chat.companionId === openChatWith.id,
    );

    if (existingIndex >= 0) {
      return MOCK_CHATS;
    }

    const injectedChat: ChatPreview = {
      id: `chat_${openChatWith.id}`,
      companionId: openChatWith.id,
      name: openChatWith.name,
      lastMessage: "Booking confirmed. Say hi 👋",
      timestamp: "Now",
      unreadCount: 1,
    };

    return [injectedChat, ...MOCK_CHATS];
  }, [openChatWith]);

  useEffect(() => {
    if (!openChatWith || autoOpenedRef.current) {
      return;
    }

    autoOpenedRef.current = true;
    navigation.navigate("ChatRoom", { companion: openChatWith });
  }, [navigation, openChatWith]);

  return (
    <Screen safe>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h2">Chats</Text>
          <Text variant="bodySmall" color="textSecondary">
            Your conversations
          </Text>
        </View>

        <FlatList
          data={chats}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              onPress={() =>
                navigation.navigate("ChatRoom", {
                  companion: {
                    id: item.companionId,
                    name: item.name,
                  },
                })
              }
              style={styles.rowWrap}
            >
              <Card shadow={false} padding="sm" style={styles.rowCard}>
                <View style={styles.avatar}>
                  <Text variant="button" color="primary">
                    {item.name.slice(0, 1)}
                  </Text>
                </View>

                <View style={styles.rowMain}>
                  <View style={styles.rowTop}>
                    <Text variant="title" numberOfLines={1}>
                      {item.name}
                    </Text>
                    <Text variant="caption" color="textMuted">
                      {item.timestamp}
                    </Text>
                  </View>

                  <View style={styles.rowBottom}>
                    <Text variant="bodySmall" color="textSecondary" numberOfLines={1}>
                      {item.lastMessage}
                    </Text>
                    {item.unreadCount > 0 ? (
                      <View style={styles.unreadBadge}>
                        <Text variant="caption" color="surface">
                          {item.unreadCount}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                </View>
              </Card>
            </Pressable>
          )}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text variant="body" color="textSecondary">
                No conversations yet
              </Text>
            </View>
          }
        />
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    header: {
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.xs,
    },
    listContent: {
      paddingBottom: theme.spacing.lg,
    },
    rowWrap: {
      marginBottom: theme.spacing.sm,
    },
    rowCard: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface,
      gap: theme.spacing.sm,
    },
    avatar: {
      width: theme.spacing.xxl,
      height: theme.spacing.xxl,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primarySoft,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      alignItems: "center",
      justifyContent: "center",
    },
    rowMain: {
      flex: 1,
      gap: theme.spacing.xs,
    },
    rowTop: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.sm,
    },
    rowBottom: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.sm,
    },
    unreadBadge: {
      minWidth: theme.spacing.lg,
      height: theme.spacing.lg,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
      alignItems: "center",
      justifyContent: "center",
      paddingHorizontal: theme.spacing.xs,
    },
    emptyState: {
      marginTop: theme.spacing.xl,
      alignItems: "center",
    },
  });

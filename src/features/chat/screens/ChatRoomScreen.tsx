import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  FlatList,
  Pressable,
  StyleSheet,
  TextInput,
  View,
  type ViewStyle,
} from "react-native";
import { Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Companion = {
  id: string;
  name: string;
  age: number;
  rate: number;
};

type Message = {
  id: string;
  sender: "user" | "companion";
  text: string;
  timestamp: string;
};

type ChatRoomScreenProps = {
  navigation: {
    goBack: () => void;
  };
  route: {
    params: {
      companion: Companion;
    };
  };
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: "m5",
    sender: "companion",
    text: "Great. I will be there on time.",
    timestamp: "10:31 AM",
  },
  {
    id: "m4",
    sender: "user",
    text: "Perfect, see you then.",
    timestamp: "10:30 AM",
  },
  {
    id: "m3",
    sender: "companion",
    text: "Works for me. Shall we meet near the cafe?",
    timestamp: "10:28 AM",
  },
  {
    id: "m2",
    sender: "user",
    text: "Can we start by 3 PM?",
    timestamp: "10:26 AM",
  },
  {
    id: "m1",
    sender: "companion",
    text: "Hi! Thanks for booking.",
    timestamp: "10:24 AM",
  },
];

export const ChatRoomScreen = ({ navigation, route }: ChatRoomScreenProps) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const companion = route.params.companion;
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [animatedMessageId, setAnimatedMessageId] = useState<string | null>(null);

  const listRef = useRef<FlatList<Message>>(null);
  const sendScale = useRef(new Animated.Value(1)).current;
  const messageFade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (!animatedMessageId) return;

    messageFade.setValue(0);
    Animated.timing(messageFade, {
      toValue: 1,
      duration: 220,
      useNativeDriver: true,
    }).start();
  }, [animatedMessageId, messageFade]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;

    const nextMessage: Message = {
      id: `${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [nextMessage, ...prev]);
    setAnimatedMessageId(nextMessage.id);
    setInput("");

    requestAnimationFrame(() => {
      listRef.current?.scrollToOffset({ offset: 0, animated: true });
    });
  };

  const handleSendPressIn = () => {
    Animated.spring(sendScale, {
      toValue: 0.94,
      useNativeDriver: true,
      speed: 25,
      bounciness: 6,
    }).start();
  };

  const handleSendPressOut = () => {
    Animated.spring(sendScale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 25,
      bounciness: 8,
    }).start();
  };

  const renderMessage = useCallback(
    ({ item }: { item: Message }) => {
      const isUser = item.sender === "user";
      const rowStyle: ViewStyle = isUser ? styles.userRow : styles.companionRow;
      const bubbleStyle: ViewStyle = isUser ? styles.userBubble : styles.companionBubble;

      const content = (
        <View style={rowStyle}>
          <View style={bubbleStyle}>
            <Text variant="bodySmall">{item.text}</Text>
          </View>
          <Text
            variant="caption"
            color="textMuted"
            style={isUser ? styles.userTime : styles.companionTime}
          >
            {item.timestamp}
          </Text>
        </View>
      );

      if (item.id === animatedMessageId) {
        return <Animated.View style={{ opacity: messageFade }}>{content}</Animated.View>;
      }

      return content;
    },
    [animatedMessageId, messageFade, styles.companionBubble, styles.companionRow, styles.companionTime, styles.userBubble, styles.userRow, styles.userTime],
  );

  return (
    <Screen safe scroll={false} padding="md">
      <View style={styles.container}>
        <View style={styles.header}>
          <Pressable style={styles.backButton} onPress={navigation.goBack}>
            <Text variant="button">Back</Text>
          </Pressable>

          <View style={styles.avatar}>
            <Text variant="button" color="primary">
              {companion.name.slice(0, 1)}
            </Text>
          </View>

          <View style={styles.headerMeta}>
            <Text variant="title">{companion.name}</Text>
            <View style={styles.onlineRow}>
              <View style={styles.onlineDot} />
              <Text variant="caption" color="textSecondary">
                Online
              </Text>
            </View>
          </View>
        </View>

        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          inverted
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.listContent}
          ListFooterComponent={
            <View style={styles.confirmedBadgeWrap}>
              <View style={styles.confirmedBadge}>
                <Text variant="caption" color="primary">
                  Booking Confirmed 🎉
                </Text>
              </View>
            </View>
          }
        />

        <View style={styles.inputBar}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type a message"
            placeholderTextColor={theme.colors.textMuted}
            style={styles.input}
          />

          <Animated.View style={{ transform: [{ scale: sendScale }] }}>
            <Pressable
              onPress={handleSend}
              onPressIn={handleSendPressIn}
              onPressOut={handleSendPressOut}
              disabled={!input.trim()}
              style={[
                styles.sendButton,
                !input.trim() ? styles.sendButtonDisabled : null,
              ]}
            >
              <Text variant="button" color="surface">
                Send
              </Text>
            </Pressable>
          </Animated.View>
        </View>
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
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    backButton: {
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.pill,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
      backgroundColor: theme.colors.surface,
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
    headerMeta: {
      flex: 1,
    },
    onlineRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.xs,
      marginTop: theme.spacing.xs,
    },
    onlineDot: {
      width: theme.spacing.xs,
      height: theme.spacing.xs,
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.success,
    },
    listContent: {
      paddingBottom: theme.spacing.md,
      paddingTop: theme.spacing.sm,
    },
    confirmedBadgeWrap: {
      alignItems: "center",
      marginBottom: theme.spacing.md,
    },
    confirmedBadge: {
      borderRadius: theme.radius.pill,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primarySoft,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
    },
    userRow: {
      alignItems: "flex-end",
      marginBottom: theme.spacing.md,
    },
    companionRow: {
      alignItems: "flex-start",
      marginBottom: theme.spacing.md,
    },
    userBubble: {
      maxWidth: "80%",
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.primarySoft,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    companionBubble: {
      maxWidth: "80%",
      borderRadius: theme.radius.lg,
      backgroundColor: theme.colors.surface,
      borderWidth: 1,
      borderColor: theme.colors.border,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
    },
    userTime: {
      marginTop: theme.spacing.xs,
      marginRight: theme.spacing.xs,
    },
    companionTime: {
      marginTop: theme.spacing.xs,
      marginLeft: theme.spacing.xs,
    },
    inputBar: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      borderTopWidth: 1,
      borderTopColor: theme.colors.border,
      paddingTop: theme.spacing.sm,
      paddingBottom: theme.spacing.sm,
      backgroundColor: theme.colors.background,
    },
    input: {
      flex: 1,
      borderWidth: 1,
      borderColor: theme.colors.border,
      borderRadius: theme.radius.pill,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      color: theme.colors.textPrimary,
      backgroundColor: theme.colors.surface,
    },
    sendButton: {
      borderRadius: theme.radius.pill,
      backgroundColor: theme.colors.primary,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      alignItems: "center",
      justifyContent: "center",
    },
    sendButtonDisabled: {
      backgroundColor: theme.colors.disabled,
    },
  });

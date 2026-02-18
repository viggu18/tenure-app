import React, { useMemo } from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type BookingItem = {
  id: string;
  companionName: string;
  date: string;
  time: string;
  status: "UPCOMING" | "COMPLETED" | "CANCELLED";
  total: number;
  hasReviewed?: boolean;
};

const MOCK_BOOKINGS: BookingItem[] = [
  {
    id: "bk_001",
    companionName: "Aanya",
    date: "Tue 13",
    time: "03:00 PM",
    status: "UPCOMING",
    total: 1978,
  },
  {
    id: "bk_002",
    companionName: "Rohan",
    date: "Sun 11",
    time: "11:00 AM",
    status: "COMPLETED",
    total: 3300,
    hasReviewed: false,
  },
  {
    id: "bk_003",
    companionName: "Diya",
    date: "Fri 09",
    time: "05:00 PM",
    status: "CANCELLED",
    total: 1650,
  },
];

export const BookingsScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const renderStatusColor = (status: BookingItem["status"]) => {
    if (status === "UPCOMING") return "primary" as const;
    if (status === "COMPLETED") return "success" as const;
    return "error" as const;
  };

  return (
    <Screen safe scroll={false}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text variant="h2">Bookings</Text>
          <Text variant="bodySmall" color="textSecondary">
            Your existing bookings
          </Text>
        </View>

        <FlatList
          data={MOCK_BOOKINGS}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => navigation.navigate("BookingDetails" as never, { booking: item } as never)}
              style={styles.cardWrap}
            >
              <Card shadow>
                <View style={styles.rowBetween}>
                  <Text variant="title">{item.companionName}</Text>
                  <Text variant="caption" color={renderStatusColor(item.status)}>
                    {item.status}
                  </Text>
                </View>
                <Text variant="bodySmall" color="textSecondary" style={styles.meta}>
                  {item.date} • {item.time}
                </Text>
                <View style={styles.rowBetween}>
                  <Text variant="caption" color="textMuted">
                    Booking ID: {item.id}
                  </Text>
                  <Text variant="title" color="primary">
                    INR {item.total}
                  </Text>
                </View>
              </Card>
            </Pressable>
          )}
          ListEmptyComponent={
            <Card shadow>
              <Text variant="body">No bookings yet</Text>
            </Card>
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
      paddingBottom: theme.spacing.xl,
    },
    cardWrap: {
      marginBottom: theme.spacing.md,
    },
    rowBetween: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: theme.spacing.sm,
    },
    meta: {
      marginTop: theme.spacing.xs,
      marginBottom: theme.spacing.sm,
    },
  });

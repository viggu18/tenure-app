import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { DiscoveryResult } from "../types";
import { theme } from "../../../theme/theme";

type Props = {
  item: DiscoveryResult;
};

const formatPrice = (amount: number, currency: string) => {
  return `${currency} ${amount}/hr`;
};

const formatRating = (rating: number, count: number) => {
  if (count === 0) return "New";
  return `${rating.toFixed(1)} (${count})`;
};

export const CompanionCard: React.FC<Props> = ({ item }) => {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={item.avatarUrl ? { uri: item.avatarUrl } : require("../../../../assets/icon.png")}
          style={styles.avatar}
        />
        <View style={styles.main}>
          <View style={styles.headerRow}>
            <Text style={styles.name} numberOfLines={1}>
              {item.fullName}
            </Text>
            {item.verified && <Text style={styles.verified}>Verified</Text>}
          </View>
          {item.headline ? (
            <Text style={styles.headline} numberOfLines={2}>
              {item.headline}
            </Text>
          ) : null}
          <View style={styles.metaRow}>
            <Text style={styles.price}>{formatPrice(item.hourlyRate, item.currency)}</Text>
            <Text style={styles.rating}>{formatRating(item.ratingAvg, item.ratingCount)}</Text>
          </View>
        </View>
      </View>
      <View style={styles.badgeRow}>
        <Text style={[styles.badge, item.isAvailableNow ? styles.badgeSuccess : styles.badgeMuted]}>
          {item.isAvailableNow ? "Available now" : "Unavailable"}
        </Text>
        {item.distanceKm != null && (
          <Text style={styles.badge}>{item.distanceKm.toFixed(1)} km</Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    ...theme.shadow.card,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.colors.primarySoft,
    marginRight: theme.spacing.md,
  },
  main: {
    flex: 1,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: theme.colors.text,
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  verified: {
    fontSize: 12,
    color: theme.colors.success,
    backgroundColor: theme.colors.primarySoft,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.radius.sm,
  },
  headline: {
    marginTop: 4,
    color: theme.colors.muted,
  },
  metaRow: {
    marginTop: theme.spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  price: {
    fontWeight: "600",
    color: theme.colors.text,
  },
  rating: {
    color: theme.colors.muted,
  },
  badgeRow: {
    marginTop: theme.spacing.sm,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  badge: {
    fontSize: 12,
    color: theme.colors.text,
    borderColor: theme.colors.border,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.radius.sm,
  },
  badgeSuccess: {
    color: theme.colors.success,
    borderColor: theme.colors.success,
  },
  badgeMuted: {
    color: theme.colors.muted,
  },
});

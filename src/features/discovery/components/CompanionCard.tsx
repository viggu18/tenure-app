import React, { useMemo } from "react";
import { Image, Text, View, type ViewStyle, type TextStyle, type ImageStyle } from "react-native";
import { DiscoveryResult } from "../types";
import { useTheme } from "../../../theme";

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
  const { theme } = useTheme();

  const styles = useMemo(() => {
    const avatarSize = theme.spacing.xxl + theme.spacing.md;
    const badgePaddingVertical = theme.spacing.xs;

    return {
      card: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.md,
        borderRadius: theme.radius.md,
        marginBottom: theme.spacing.md,
        borderWidth: 1,
        borderColor: theme.colors.border,
        ...theme.shadows.card,
      } as ViewStyle,
      row: {
        flexDirection: "row",
        alignItems: "center",
      } as ViewStyle,
      avatar: {
        width: avatarSize,
        height: avatarSize,
        borderRadius: avatarSize / 2,
        backgroundColor: theme.colors.primarySoft,
        marginRight: theme.spacing.md,
      } as ImageStyle,
      main: {
        flex: 1,
      } as ViewStyle,
      headerRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      } as ViewStyle,
      name: {
        fontSize: theme.typography.body.fontSize,
        fontWeight: "600",
        color: theme.colors.textPrimaryPrimary,
        flex: 1,
        marginRight: theme.spacing.sm,
      } as TextStyle,
      verified: {
        fontSize: theme.typography.caption.fontSize,
        color: theme.colors.success,
        backgroundColor: theme.colors.primarySoft,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: badgePaddingVertical,
        borderRadius: theme.radius.sm,
      } as TextStyle,
      headline: {
        marginTop: theme.spacing.xs,
        color: theme.colors.textPrimaryMuted,
      } as TextStyle,
      metaRow: {
        marginTop: theme.spacing.sm,
        flexDirection: "row",
        justifyContent: "space-between",
      } as ViewStyle,
      price: {
        fontWeight: "600",
        color: theme.colors.textPrimaryPrimary,
      } as TextStyle,
      rating: {
        color: theme.colors.textPrimaryMuted,
      } as TextStyle,
      badgeRow: {
        marginTop: theme.spacing.sm,
        flexDirection: "row",
        justifyContent: "space-between",
      } as ViewStyle,
      badge: {
        fontSize: theme.typography.caption.fontSize,
        color: theme.colors.textPrimaryPrimary,
        borderColor: theme.colors.border,
        borderWidth: 1,
        paddingHorizontal: theme.spacing.sm,
        paddingVertical: badgePaddingVertical,
        borderRadius: theme.radius.sm,
      } as TextStyle,
      badgeSuccess: {
        color: theme.colors.success,
        borderColor: theme.colors.success,
      } as TextStyle,
      badgeMuted: {
        color: theme.colors.textPrimaryMuted,
      } as TextStyle,
    };
  }, [theme]);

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

import React, { useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { Button, Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type CompanionProfile = {
  id: string;
  name: string;
  age: number;
  bio: string;
  location: string;
  distance: string;
  category: string;
  languages: string[];
  availabilityDays: string[];
  availabilityTime: string;
  vehicle: string;
  profession: string;
  rate: number;
  rating: number;
};

const PROFILE: CompanionProfile = {
  id: "cmp_01",
  name: "Aanya",
  age: 24,
  bio: "I love meaningful conversations, spontaneous city plans, and curated movie nights. I focus on helping people feel comfortable, safe, and genuinely connected during every hangout.",
  location: "Bengaluru",
  distance: "2.3 km away",
  category: "Movie Mate",
  languages: ["Kannada", "English", "Hindi"],
  availabilityDays: ["Fri", "Sat", "Sun"],
  availabilityTime: "10:00 AM - 8:00 PM",
  vehicle: "Car (electric)",
  profession: "Content Creator",
  rate: 899,
  rating: 4.8,
};

const MOCK_IMAGES = ["img_1", "img_2", "img_3"] as const;

export const CompanionProfileScreen = () => {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const [liked, setLiked] = useState(false);
  const likeScale = useRef(new Animated.Value(1)).current;

  const styles = useMemo(() => createStyles(theme), [theme]);

  const handleLike = () => {
    Animated.sequence([
      Animated.spring(likeScale, {
        toValue: 1.15,
        useNativeDriver: true,
        speed: 28,
        bounciness: 8,
      }),
      Animated.spring(likeScale, {
        toValue: 1,
        useNativeDriver: true,
        speed: 28,
        bounciness: 8,
      }),
    ]).start();

    setLiked((prev) => !prev);
  };

  return (
    <Screen safe scroll={false} padding="md">
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          bounces={false}
        >
          <View style={styles.carouselSection}>
            <ScrollView
              horizontal
              pagingEnabled
              showsHorizontalScrollIndicator={false}
              style={styles.carousel}
            >
              {MOCK_IMAGES.map((item, index) => (
                <View key={item} style={styles.imageSlide}>
                  <LinearGradient
                    colors={[theme.colors.primary, theme.colors.secondary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.imagePlaceholder}
                  >
                    <Text variant="title" color="surface">
                      Photo {index + 1}
                    </Text>
                  </LinearGradient>
                </View>
              ))}
            </ScrollView>

            <Pressable
              style={styles.floatingLeft}
              onPress={() => navigation.goBack()}
            >
              <Text variant="button">Back</Text>
            </Pressable>

            <Animated.View
              style={[
                styles.floatingRight,
                { transform: [{ scale: likeScale }] },
              ]}
            >
              <Pressable onPress={handleLike}>
                <Text
                  variant="button"
                  color={liked ? "primary" : "textPrimary"}
                >
                  {liked ? "Liked" : "Like"}
                </Text>
              </Pressable>
            </Animated.View>
          </View>

          <View style={styles.infoSection}>
            <Text variant="h2">
              {PROFILE.name}, {PROFILE.age}
            </Text>
            <Text
              variant="caption"
              color="textSecondary"
              style={styles.metaTop}
            >
              {PROFILE.location} • {PROFILE.distance}
            </Text>

            <View style={styles.categoryChip}>
              <Text variant="caption" color="primary">
                {PROFILE.category}
              </Text>
            </View>

            <View style={styles.ratingRow}>
              <Text variant="title" color="warning">
                ★★★★★
              </Text>
              <Text variant="bodySmall" color="textSecondary">
                {PROFILE.rating.toFixed(1)} rating
              </Text>
            </View>
            <Pressable
              style={styles.reviewsButton}
              onPress={() =>
                navigation.navigate(
                  "Reviews" as never,
                  {
                    companion: {
                      id: PROFILE.id,
                      name: PROFILE.name,
                      age: PROFILE.age,
                      rate: PROFILE.rate,
                    },
                  } as never,
                )
              }
            >
              <Text variant="button" color="primary">
                View Reviews
              </Text>
            </Pressable>
          </View>

          <View style={styles.sectionWrap}>
            <Text variant="title">About</Text>
            <Text
              variant="bodySmall"
              color="textSecondary"
              style={styles.aboutText}
            >
              {PROFILE.bio}
            </Text>
          </View>

          <Card shadow style={styles.sectionWrap}>
            <Text variant="title">Details</Text>
            <View style={styles.detailList}>
              <View style={styles.detailRow}>
                <Text variant="bodySmall" color="textSecondary">
                  Languages
                </Text>
                <Text variant="bodySmall">{PROFILE.languages.join(", ")}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text variant="bodySmall" color="textSecondary">
                  Available Days
                </Text>
                <Text variant="bodySmall">
                  {PROFILE.availabilityDays.join(", ")}
                </Text>
              </View>
              <View style={styles.detailRow}>
                <Text variant="bodySmall" color="textSecondary">
                  Available Time
                </Text>
                <Text variant="bodySmall">{PROFILE.availabilityTime}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text variant="bodySmall" color="textSecondary">
                  Vehicle
                </Text>
                <Text variant="bodySmall">{PROFILE.vehicle}</Text>
              </View>
              <View style={styles.detailRow}>
                <Text variant="bodySmall" color="textSecondary">
                  Profession
                </Text>
                <Text variant="bodySmall">{PROFILE.profession}</Text>
              </View>
            </View>
          </Card>

          <Card shadow style={styles.pricingSection}>
            <Text variant="title">Pricing</Text>
            <Text variant="h2" color="primary" style={styles.rateText}>
              INR {PROFILE.rate} / hour
            </Text>
          </Card>
        </ScrollView>

        <View style={styles.ctaWrap}>
          <Button
            title="Book Now"
            fullWidth
            onPress={() =>
              navigation.navigate(
                "BookingFlow" as never,
                {
                  companion: {
                    id: PROFILE.id,
                    name: PROFILE.name,
                    age: PROFILE.age,
                    rate: PROFILE.rate,
                    locationName: PROFILE.location,
                    category: PROFILE.category,
                  },
                } as never,
              )
            }
          />
        </View>
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) => {
  const imageHeight = Dimensions.get("window").height * 0.4;
  const slideWidth = Dimensions.get("window").width - theme.spacing.md * 2;

  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      paddingBottom: theme.spacing.xxl + theme.spacing.xl,
    },
    carouselSection: {
      marginBottom: theme.spacing.lg,
      position: "relative",
    },
    carousel: {
      borderRadius: theme.radius.xl,
      overflow: "hidden",
      ...theme.shadows.card,
    },
    imageSlide: {
      width: slideWidth,
      height: imageHeight,
    },
    imagePlaceholder: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.radius.xl,
    },
    floatingLeft: {
      position: "absolute",
      top: theme.spacing.md,
      left: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderWidth: 1,
      borderRadius: theme.radius.pill,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      ...theme.shadows.dropdown,
    },
    floatingRight: {
      position: "absolute",
      top: theme.spacing.md,
      right: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderWidth: 1,
      borderRadius: theme.radius.pill,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      ...theme.shadows.dropdown,
    },
    infoSection: {
      marginBottom: theme.spacing.lg,
    },
    metaTop: {
      marginTop: theme.spacing.xs,
    },
    categoryChip: {
      alignSelf: "flex-start",
      marginTop: theme.spacing.sm,
      borderRadius: theme.radius.pill,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primarySoft,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
    },
    ratingRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      marginTop: theme.spacing.md,
    },
    reviewsButton: {
      marginTop: theme.spacing.sm,
      alignSelf: "flex-start",
      borderWidth: 1,
      borderColor: theme.colors.primary,
      borderRadius: theme.radius.pill,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      backgroundColor: theme.colors.primarySoft,
    },
    sectionWrap: {
      marginBottom: theme.spacing.lg,
    },
    aboutText: {
      marginTop: theme.spacing.sm,
    },
    detailList: {
      marginTop: theme.spacing.md,
      gap: theme.spacing.sm,
    },
    detailRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      gap: theme.spacing.md,
    },
    pricingSection: {
      marginBottom: theme.spacing.lg,
    },
    rateText: {
      marginTop: theme.spacing.xs,
    },
    ctaWrap: {
      position: "absolute",
      left: theme.spacing.md,
      right: theme.spacing.md,
      bottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
      paddingTop: theme.spacing.sm,
    },
  });
};

import React, { useMemo, useState } from "react";
import { FlatList, Image, Pressable, StyleSheet, View } from "react-native";
import MapView, { Marker, PROVIDER_DEFAULT } from "react-native-maps";
import * as Location from "expo-location";
import { useNavigation } from "@react-navigation/native";
import { Button, Card, Screen, Text } from "../../../shared/components";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type DiscoveryMode = "feed" | "map";

type PermissionState =
  | "idle"
  | "granted"
  | "denied"
  | "undetermined";

type Companion = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  age: number;
  locationName: string;
  category: string;
  rate: number;
  avatar: string;
};

type CompanionWithDistance = Companion & {
  distanceKm: number | null;
};

type NearbyMarker = {
  id: string;
  name: string;
  age: number;
  category: string;
  rate: number;
  locationName: string;
  latitude: number;
  longitude: number;
  avatar: string;
};

type UserLocation = {
  latitude: number;
  longitude: number;
};

const MOCK_COMPANIONS: Companion[] = [
  {
    id: "1",
    name: "Aarav",
    lat: 12.9716,
    lng: 77.5946,
    age: 25,
    locationName: "Bengaluru",
    category: "Movie Mate",
    rate: 799,
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    id: "2",
    name: "Diya",
    lat: 12.9141,
    lng: 74.856,
    age: 23,
    locationName: "Mangaluru",
    category: "Travel Mate",
    rate: 699,
    avatar: "https://i.pravatar.cc/120?img=5",
  },
  {
    id: "3",
    name: "Nikhil",
    lat: 9.9312,
    lng: 76.2673,
    age: 27,
    locationName: "Kochi",
    category: "Travel Mate",
    rate: 999,
    avatar: "https://i.pravatar.cc/120?img=15",
  },
  {
    id: "4",
    name: "Meera",
    lat: 11.0168,
    lng: 76.9558,
    age: 24,
    locationName: "Coimbatore",
    category: "Movie Mate",
    rate: 849,
    avatar: "https://i.pravatar.cc/120?img=32",
  },
  {
    id: "5",
    name: "Rohan",
    lat: 13.0827,
    lng: 80.2707,
    age: 28,
    locationName: "Chennai",
    category: "Travel Mate",
    rate: 1099,
    avatar: "https://i.pravatar.cc/120?img=11",
  },
  {
    id: "6",
    name: "Ishita",
    lat: 17.385,
    lng: 78.4867,
    age: 26,
    locationName: "Hyderabad",
    category: "Movie Mate",
    rate: 899,
    avatar: "https://i.pravatar.cc/120?img=47",
  },
];
const MAP_DELTA = {
  latitudeDelta: 0.2,
  longitudeDelta: 0.2,
};
const NEARBY_OFFSETS = [
  { lat: 0.006, lng: 0.004 },
  { lat: -0.005, lng: 0.006 },
  { lat: 0.004, lng: -0.005 },
];

const toRad = (deg: number) => (deg * Math.PI) / 180;

const getDistanceKm = (from: UserLocation, to: { lat: number; lng: number }) => {
  const earthRadiusKm = 6371;
  const dLat = toRad(to.lat - from.latitude);
  const dLng = toRad(to.lng - from.longitude);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.latitude)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
};

export const DiscoveryScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [mode, setMode] = useState<DiscoveryMode>("feed");
  const [permissionStatus, setPermissionStatus] = useState<PermissionState>("idle");
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [companions] = useState<Companion[]>(MOCK_COMPANIONS);
  const [selectedCompanionId, setSelectedCompanionId] = useState<string | null>(null);

  const companionsWithDistance = useMemo<CompanionWithDistance[]>(() => {
    const mapped = companions.map((companion) => ({
      ...companion,
      distanceKm: userLocation
        ? getDistanceKm(userLocation, { lat: companion.lat, lng: companion.lng })
        : null,
    }));

    if (!userLocation) {
      return mapped;
    }

    return mapped.sort((a, b) => (a.distanceKm ?? Number.MAX_SAFE_INTEGER) - (b.distanceKm ?? Number.MAX_SAFE_INTEGER));
  }, [companions, userLocation]);

  const selectedCompanion = useMemo(
    () => companionsWithDistance.find((item) => item.id === selectedCompanionId) ?? null,
    [companionsWithDistance, selectedCompanionId],
  );
  const nearbyMarkers = useMemo<NearbyMarker[]>(() => {
    if (!userLocation) return [];

    return companionsWithDistance.slice(0, 3).map((companion, index) => ({
      id: companion.id,
      name: companion.name,
      age: companion.age,
      category: companion.category,
      rate: companion.rate,
      locationName: companion.locationName,
      latitude: userLocation.latitude + (NEARBY_OFFSETS[index]?.lat ?? 0),
      longitude: userLocation.longitude + (NEARBY_OFFSETS[index]?.lng ?? 0),
      avatar: companion.avatar,
    }));
  }, [companionsWithDistance, userLocation]);

  const fetchCurrentLocation = async () => {
    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.High,
    });
    setUserLocation({
      latitude: location.coords.latitude,
      longitude: location.coords.longitude,
    });
  };

  const ensureLocationPermission = async () => {
    const current = await Location.getForegroundPermissionsAsync();

    if (current.granted) {
      setPermissionStatus("granted");
      await fetchCurrentLocation();
      return;
    }

    setPermissionStatus(current.status as PermissionState);

    const requested = await Location.requestForegroundPermissionsAsync();

    if (!requested.granted) {
      setPermissionStatus("denied");
      return;
    }

    setPermissionStatus("granted");
    await fetchCurrentLocation();
  };

  const handleModeChange = async (nextMode: DiscoveryMode) => {
    setMode(nextMode);
    setSelectedCompanionId(null);

    if (nextMode === "map") {
      await ensureLocationPermission();
    }
  };

  const renderFeedItem = ({ item }: { item: CompanionWithDistance }) => (
    <Pressable
      onPress={() =>
        navigation.navigate("CompanionProfile" as never, { companionId: item.id } as never)
      }
      style={styles.feedItemWrap}
    >
      <Card shadow>
        <View style={styles.feedHeaderRow}>
          <View>
            <Text variant="h3">{item.name}, {item.age}</Text>
            <Text variant="caption" color="textSecondary">{item.locationName}</Text>
          </View>
          <View style={styles.categoryChip}>
            <Text variant="caption" color="primary">{item.category}</Text>
          </View>
        </View>

        <View style={styles.feedFooterRow}>
          <Text variant="title">INR {item.rate} / hour</Text>
          {item.distanceKm !== null ? (
            <Text variant="caption" color="textSecondary">
              {item.distanceKm.toFixed(1)} km away
            </Text>
          ) : null}
        </View>
      </Card>
    </Pressable>
  );

  const renderMapContent = () => {
    if (permissionStatus === "denied") {
      return (
        <Card shadow style={styles.permissionCard}>
          <Text variant="title">Location Access Needed</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.permissionDescription}>
            Enable location access to find nearby companions and sort results by distance.
          </Text>
          <Button title="Enable Location" onPress={() => void ensureLocationPermission()} fullWidth />
        </Card>
      );
    }

    if (!userLocation) {
      return (
        <Card shadow style={styles.permissionCard}>
          <Text variant="title">Finding Your Location</Text>
          <Text variant="bodySmall" color="textSecondary" style={styles.permissionDescription}>
            Please allow location access to view companions on the map.
          </Text>
          <Button title="Enable Location" onPress={() => void ensureLocationPermission()} fullWidth />
        </Card>
      );
    }

    return (
      <View style={styles.mapContainer}>
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          region={{
            latitude: userLocation.latitude,
            longitude: userLocation.longitude,
            ...MAP_DELTA,
          }}
          showsUserLocation
          showsMyLocationButton
        >
          <Marker
            coordinate={{
              latitude: userLocation.latitude,
              longitude: userLocation.longitude,
            }}
            title="You"
            pinColor={theme.colors.accent}
          />

          {nearbyMarkers.map((companion) => (
            <Marker
              key={companion.id}
              coordinate={{ latitude: companion.latitude, longitude: companion.longitude }}
              title={companion.name}
              description={`${companion.category} • INR ${companion.rate}/hour`}
              tracksViewChanges={false}
              onPress={() => setSelectedCompanionId(companion.id)}
            >
              <View style={styles.markerOuter}>
                <Image source={{ uri: companion.avatar }} style={styles.markerImage} />
              </View>
            </Marker>
          ))}
        </MapView>

        {selectedCompanion ? (
          <Pressable
            style={styles.mapPreviewPressable}
            onPress={() =>
              navigation.navigate(
                "CompanionProfile" as never,
                { companionId: selectedCompanion.id } as never,
              )
            }
          >
            <Card shadow>
              <Text variant="title">{selectedCompanion.name}, {selectedCompanion.age}</Text>
              <Text variant="bodySmall" color="textSecondary">
                {selectedCompanion.locationName} • {selectedCompanion.category}
              </Text>
              <Text variant="caption" color="primary" style={styles.mapPreviewRate}>
                INR {selectedCompanion.rate} / hour
              </Text>
            </Card>
          </Pressable>
        ) : null}
      </View>
    );
  };

  return (
    <Screen safe scroll={false}>
      <View style={styles.root}>
        <View style={styles.headerRow}>
          <View>
            <Text variant="h1">Discover</Text>
            <Text variant="bodySmall" color="textSecondary">
              Find your perfect companion
            </Text>
          </View>
        </View>

        <View style={styles.toggleRow}>
          <Pressable
            style={[
              styles.toggleChip,
              mode === "feed" ? styles.toggleChipActive : styles.toggleChipInactive,
            ]}
            onPress={() => void handleModeChange("feed")}
          >
            <Text variant="button" color={mode === "feed" ? "surface" : "textSecondary"}>
              Feed
            </Text>
          </Pressable>

          <Pressable
            style={[
              styles.toggleChip,
              mode === "map" ? styles.toggleChipActive : styles.toggleChipInactive,
            ]}
            onPress={() => void handleModeChange("map")}
          >
            <Text variant="button" color={mode === "map" ? "surface" : "textSecondary"}>
              Map
            </Text>
          </Pressable>
        </View>

        {mode === "feed" ? (
          <FlatList
            data={companionsWithDistance}
            keyExtractor={(item) => item.id}
            renderItem={renderFeedItem}
            contentContainerStyle={styles.feedListContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          renderMapContent()
        )}
      </View>
    </Screen>
  );
};

const createStyles = (theme: AppTheme) =>
  StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    headerRow: {
      marginBottom: theme.spacing.md,
    },
    toggleRow: {
      flexDirection: "row",
      alignItems: "center",
      marginBottom: theme.spacing.lg,
      gap: theme.spacing.sm,
    },
    toggleChip: {
      flex: 1,
      borderRadius: theme.radius.lg,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      alignItems: "center",
      borderWidth: 1,
    },
    toggleChipActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    toggleChipInactive: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
    },
    feedListContent: {
      paddingBottom: theme.spacing.xl,
    },
    feedItemWrap: {
      marginBottom: theme.spacing.md,
    },
    feedHeaderRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: theme.spacing.md,
      gap: theme.spacing.md,
    },
    categoryChip: {
      borderRadius: theme.radius.pill,
      borderWidth: 1,
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.primarySoft,
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing.xs,
    },
    feedFooterRow: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: theme.spacing.sm,
    },
    permissionCard: {
      marginTop: theme.spacing.lg,
    },
    permissionDescription: {
      marginTop: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    mapContainer: {
      flex: 1,
      borderRadius: theme.radius.lg,
      overflow: "hidden",
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    map: {
      flex: 1,
    },
    mapPreviewPressable: {
      position: "absolute",
      left: theme.spacing.md,
      right: theme.spacing.md,
      bottom: theme.spacing.md,
    },
    mapPreviewRate: {
      marginTop: theme.spacing.xs,
    },
    markerOuter: {
      width: theme.spacing.xl + theme.spacing.sm,
      height: theme.spacing.xl + theme.spacing.sm,
      borderRadius: theme.radius.pill,
      borderWidth: 2,
      borderColor: theme.colors.surface,
      backgroundColor: theme.colors.primarySoft,
      overflow: "hidden",
      ...theme.shadows.card,
    },
    markerImage: {
      width: "100%",
      height: "100%",
    },
  });

import React, { useEffect, useMemo, useRef } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator, BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { Animated, Dimensions, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../features/auth/AuthProvider";
import { LoginScreen } from "../features/auth/screens/LoginScreen";
import { RegisterScreen } from "../features/auth/screens/RegisterScreen";
import { DiscoveryScreen } from "../features/discovery/DiscoveryScreen";
import { ProfileScreen } from "../features/profile/screens/ProfileScreen";
import { OnboardingScreen } from "../features/profile/screens/OnboardingScreen";
import { useProfile } from "../features/profile/useProfile";
import { ChatListScreen } from "../features/chat/screens/ChatListScreen";
import { ChatRoomScreen } from "../features/chat/screens/ChatRoomScreen";
import { WalletScreen } from "../features/wallet/screens/WalletScreen";
import { ReviewsScreen } from "../features/reviews/screens/ReviewsScreen";
import { LeaveReviewScreen } from "../features/reviews/screens/LeaveReviewScreen";
import { CompanionProfileScreen } from "../features/profile/screens/CompanionProfileScreen";
import { BookingDetailsScreen } from "../features/booking/BookingDetailsScreen";
import { BookingFlowScreen } from "../features/booking/BookingFlowScreen";
import { SafetyCenterScreen } from "../features/safety/screens/SafetyCenterScreen";
import { ReportUserScreen } from "../features/safety/screens/ReportUserScreen";
import { BlockUserScreen } from "../features/safety/screens/BlockUserScreen";
import { theme } from "../theme/theme";

const AuthStack = createNativeStackNavigator();
const AppStack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const AuthNavigator = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen name="Login" component={LoginScreen} />
    <AuthStack.Screen name="Register" component={RegisterScreen} />
  </AuthStack.Navigator>
);

const tabIcons: Record<string, keyof typeof Ionicons.glyphMap> = {
  Discovery: "compass-outline",
  Bookings: "calendar-outline",
  ChatList: "chatbubble-ellipses-outline",
  Wallet: "wallet-outline",
  Profile: "person-outline",
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({ state, descriptors, navigation }) => {
  const tabWidth = useMemo(() => Dimensions.get("window").width / state.routes.length, [state.routes.length]);
  const translateX = useRef(new Animated.Value(state.index * tabWidth)).current;

  useEffect(() => {
    Animated.spring(translateX, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      speed: 20,
      bounciness: 8,
    }).start();
  }, [state.index, tabWidth, translateX]);

  return (
    <View style={styles.tabContainer}>
      <Animated.View style={[styles.indicator, { width: tabWidth - 24, transform: [{ translateX: Animated.add(translateX, new Animated.Value(12)) }] }]} />
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const onPress = () => {
          const event = navigation.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const color = isFocused ? theme.colors.primary : theme.colors.muted;
        const iconName = tabIcons[route.name] ?? "ellipse-outline";

        return (
          <Pressable key={route.key} onPress={onPress} style={styles.tabItem}>
            <Ionicons name={iconName} size={22} color={color} />
            <Text style={[styles.tabLabel, { color }]}>{options.title ?? route.name}</Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const MainTabs = () => (
  <Tabs.Navigator
    screenOptions={{ headerShown: false }}
    tabBar={(props) => <CustomTabBar {...props} />}
  >
    <Tabs.Screen name="Discovery" component={DiscoveryScreen} />
    <Tabs.Screen name="Bookings" component={BookingFlowScreen} />
    <Tabs.Screen name="ChatList" component={ChatListScreen} options={{ title: "Chat" }} />
    <Tabs.Screen name="Wallet" component={WalletScreen} />
    <Tabs.Screen name="Profile" component={ProfileScreen} />
  </Tabs.Navigator>
);

const AppNavigator = () => {
  const { profile, isLoading } = useProfile();

  if (isLoading) return null;

  return (
    <AppStack.Navigator initialRouteName={profile ? "Tabs" : "Onboarding"}>
      <AppStack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
      <AppStack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
      <AppStack.Screen name="CompanionProfile" component={CompanionProfileScreen} />
      <AppStack.Screen name="ChatRoom" component={ChatRoomScreen} />
      <AppStack.Screen name="Reviews" component={ReviewsScreen} />
      <AppStack.Screen name="LeaveReview" component={LeaveReviewScreen} />
      <AppStack.Screen name="BookingDetails" component={BookingDetailsScreen} />
      <AppStack.Screen name="SafetyCenter" component={SafetyCenterScreen} />
      <AppStack.Screen name="ReportUser" component={ReportUserScreen} />
      <AppStack.Screen name="BlockUser" component={BlockUserScreen} />
    </AppStack.Navigator>
  );
};

export const RootNavigation = () => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) return null;

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppNavigator /> : <AuthNavigator />}
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingTop: 8,
    paddingBottom: 12,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  indicator: {
    position: "absolute",
    top: 6,
    height: 3,
    borderRadius: 999,
    backgroundColor: theme.colors.primary,
  },
  tabItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  tabLabel: {
    marginTop: 4,
    fontSize: 11,
    fontWeight: "600",
  },
});

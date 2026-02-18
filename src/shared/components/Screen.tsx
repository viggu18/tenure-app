import React from "react";
import { ScrollView, View, type ViewStyle } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../theme";
import type { SpacingKey } from "../../theme";

export interface ScreenProps {
  children: React.ReactNode;
  scroll?: boolean;
  safe?: boolean;
  padding?: SpacingKey;
}

export const Screen = ({
  children,
  scroll = false,
  safe = true,
  padding = "lg",
}: ScreenProps) => {
  const { theme } = useTheme();

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const contentStyle: ViewStyle = {
    flexGrow: 1,
    padding: theme.spacing[padding],
  };

  const content = scroll ? (
    <ScrollView
      contentContainerStyle={contentStyle}
      showsVerticalScrollIndicator={false}
      bounces={false}
      alwaysBounceVertical={false}
      overScrollMode="never"
    >
      {children}
    </ScrollView>
  ) : (
    <View style={contentStyle}>{children}</View>
  );

  if (!safe) {
    return <View style={containerStyle}>{content}</View>;
  }

  return <SafeAreaView style={containerStyle}>{content}</SafeAreaView>;
};

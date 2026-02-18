import React from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "../../theme";
import { Text } from "./Text";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";

export interface ButtonProps extends Omit<PressableProps, "onPress"> {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export const Button = ({
  title,
  onPress,
  variant = "primary",
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  ...rest
}: ButtonProps) => {
  const { theme } = useTheme();
  const isDisabled = disabled || loading;
  const styles = theme.buttons[variant];
  const shouldUseGradient = variant === "primary" && styles.gradient;

  const {
    paddingHorizontal,
    paddingVertical,
    borderRadius,
    backgroundColor,
    ...containerRest
  } = styles.container;

  const containerStyle: ViewStyle = {
    ...containerRest,
    borderRadius,
    backgroundColor: shouldUseGradient ? "transparent" : backgroundColor,
    width: fullWidth ? "100%" : undefined,
    opacity: isDisabled ? 0.6 : 1,
    ...(shouldUseGradient ? { overflow: "hidden" } : null),
  };

  const contentStyle: ViewStyle = {
    paddingHorizontal,
    paddingVertical,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  };

  const textStyle: TextStyle = styles.text;

  const content = (
    <>
      {loading ? (
        <ActivityIndicator color={textStyle.color ?? theme.colors.surface} />
      ) : (
        <Text variant="button" style={textStyle}>
          {title}
        </Text>
      )}
    </>
  );

  return (
    <Pressable
      {...rest}
      onPress={onPress}
      disabled={isDisabled}
      style={({ pressed }) => [
        containerStyle,
        pressed && !isDisabled ? { opacity: 0.9 } : null,
        style,
      ]}
    >
      {shouldUseGradient ? (
        <LinearGradient
          colors={styles.gradient ?? []}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[
            StyleSheet.absoluteFillObject,
            { borderRadius: borderRadius as number },
          ]}
        />
      ) : null}
      <View style={contentStyle}>{content}</View>
    </Pressable>
  );
};

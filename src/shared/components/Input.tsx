import React, { useMemo, useState } from "react";
import {
  TextInput,
  View,
  type TextInputProps,
  type KeyboardTypeOptions,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { useTheme } from "../../theme";
import { Text } from "./Text";

export interface InputProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  label?: string;
  error?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  numberOfLines?: number;
  onBlur?: () => void;
  onFocus?: () => void;
  style?: ViewStyle;
  inputProps?: Omit<TextInputProps, "value" | "onChangeText" | "style">;
}

export const Input = ({
  value,
  onChangeText,
  placeholder,
  label,
  error,
  secureTextEntry,
  keyboardType,
  multiline,
  numberOfLines,
  onBlur,
  onFocus,
  style,
  inputProps,
}: InputProps) => {
  const { theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  const state = useMemo(() => {
    if (error) return "error";
    if (isFocused) return "focused";
    return "default";
  }, [error, isFocused]);

  const inputStyles = theme.inputs[state];

  const inputHeightStyle: TextStyle | undefined = multiline
    ? {
        minHeight: theme.spacing.xxl + theme.spacing.lg,
        textAlignVertical: "top",
      }
    : undefined;

  return (
    <View style={style}>
      {label ? (
        <Text
          variant="bodySmall"
          color="textSecondary"
          style={{ marginBottom: theme.spacing.xs }}
        >
          {label}
        </Text>
      ) : null}
      <View style={inputStyles.container}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={inputStyles.placeholderColor}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={numberOfLines}
          onFocus={() => {
            setIsFocused(true);
            onFocus?.();
          }}
          onBlur={() => {
            setIsFocused(false);
            onBlur?.();
          }}
          style={[inputStyles.text as TextStyle, inputHeightStyle]}
          {...inputProps}
        />
      </View>
      {error ? (
        <Text
          variant="caption"
          color="error"
          style={{ marginTop: theme.spacing.xs }}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
};

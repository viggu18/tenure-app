import React, { useMemo } from "react";
import { Pressable, View, type ViewStyle } from "react-native";
import { Controller, type Control, type FieldValues, type Path, type RegisterOptions } from "react-hook-form";
import { useTheme } from "../../theme";
import { Text } from "./Text";
import { FormError } from "./FormError";

export interface FormSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  options: string[];
  rules?: RegisterOptions<T>;
  style?: ViewStyle;
}

export const FormSelect = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  options,
  rules,
  style,
}: FormSelectProps<T>) => {
  const { theme } = useTheme();

  const containerStyle = useMemo<ViewStyle>(
    () => ({
      ...theme.inputs.default.container,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    }),
    [theme],
  );

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const currentIndex = options.findIndex((option) => option === value);
        const nextValue = options.length
          ? options[(currentIndex + 1) % options.length]
          : "";

        return (
          <View style={style}>
            {label ? (
              <Text variant="bodySmall" color="textSecondary" style={{ marginBottom: theme.spacing.xs }}>
                {label}
              </Text>
            ) : null}
            <Pressable onPress={() => onChange(nextValue)} style={containerStyle}>
              <Text variant="bodySmall" color={value ? "textPrimary" : "textMuted"}>
                {value || placeholder || "Select"}
              </Text>
            </Pressable>
            <FormError message={error?.message} />
          </View>
        );
      }}
    />
  );
};

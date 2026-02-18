import React, { useMemo } from "react";
import { Pressable, View, type ViewStyle } from "react-native";
import { Controller, type Control, type FieldValues, type Path, type RegisterOptions } from "react-hook-form";
import { useTheme } from "../../theme";
import { Text } from "./Text";
import { FormError } from "./FormError";

export interface FormChipsProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  options: string[];
  label?: string;
  multi?: boolean;
  rules?: RegisterOptions<T>;
  style?: ViewStyle;
}

export const FormChips = <T extends FieldValues>({
  name,
  control,
  options,
  label,
  multi = true,
  rules,
  style,
}: FormChipsProps<T>) => {
  const { theme } = useTheme();

  const styles = useMemo(() => {
    return {
      wrapper: {
        marginBottom: theme.spacing.sm,
      } as ViewStyle,
      row: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: theme.spacing.sm,
      } as ViewStyle,
      chip: {
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.radius.lg,
        borderWidth: 1,
        borderColor: theme.colors.border,
      } as ViewStyle,
      chipSelected: {
        backgroundColor: theme.colors.primarySoft,
        borderColor: theme.colors.primary,
      } as ViewStyle,
    };
  }, [theme]);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const selectedValues = Array.isArray(value) ? value : value ? [value] : [];

        const toggle = (option: string) => {
          if (multi) {
            if (selectedValues.includes(option)) {
              onChange(selectedValues.filter((item) => item !== option));
            } else {
              onChange([...selectedValues, option]);
            }
          } else {
            onChange(option);
          }
        };

        return (
          <View style={[styles.wrapper, style]}>
            {label ? (
              <Text variant="bodySmall" color="textSecondary" style={{ marginBottom: theme.spacing.xs }}>
                {label}
              </Text>
            ) : null}
            <View style={styles.row}>
              {options.map((option) => {
                const isSelected = selectedValues.includes(option);
                return (
                  <Pressable
                    key={option}
                    onPress={() => toggle(option)}
                    style={[styles.chip, isSelected ? styles.chipSelected : null]}
                  >
                    <Text variant="bodySmall" color={isSelected ? "textPrimary" : "textSecondary"}>
                      {option}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <FormError message={error?.message as string | undefined} />
          </View>
        );
      }}
    />
  );
};

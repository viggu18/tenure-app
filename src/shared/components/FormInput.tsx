import React from "react";
import type { KeyboardTypeOptions, TextStyle, ViewStyle } from "react-native";
import { Controller, type Control, type FieldValues, type Path, type RegisterOptions } from "react-hook-form";
import { Input } from "./Input";

export interface FormInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  rules?: RegisterOptions<T>;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  multiline?: boolean;
  numberOfLines?: number;
  style?: ViewStyle;
  inputProps?: Omit<React.ComponentProps<typeof Input>,
    "value" | "onChangeText" | "label" | "error" | "secureTextEntry" | "keyboardType" | "multiline" | "numberOfLines" | "style" | "inputProps">;
  textStyle?: TextStyle;
}

export const FormInput = <T extends FieldValues>({
  name,
  control,
  label,
  placeholder,
  rules,
  secureTextEntry,
  keyboardType,
  multiline,
  numberOfLines,
  style,
  inputProps,
}: FormInputProps<T>) => (
  <Controller
    control={control}
    name={name}
    rules={rules}
    render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
      <Input
        value={String(value ?? "")}
        onChangeText={onChange}
        onBlur={onBlur}
        label={label}
        placeholder={placeholder}
        error={error?.message}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={numberOfLines}
        style={style}
        inputProps={inputProps}
      />
    )}
  />
);

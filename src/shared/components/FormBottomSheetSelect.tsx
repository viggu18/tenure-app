import React from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type RegisterOptions,
} from "react-hook-form";
import type { ViewStyle } from "react-native";
import { BottomSheetSelect, type SelectOption } from "./BottomSheetSelect";
import { FormError } from "./FormError";

export interface FormBottomSheetSelectProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  options: SelectOption[];
  label?: string;
  placeholder?: string;
  rules?: RegisterOptions<T>;
  isSearchable?: boolean;
  isClearable?: boolean;
  isDisabled?: boolean;
  style?: ViewStyle;
}

export const FormBottomSheetSelect = <T extends FieldValues>({
  name,
  control,
  options,
  label,
  placeholder,
  rules,
  isSearchable,
  isClearable,
  isDisabled,
  style,
}: FormBottomSheetSelectProps<T>) => {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange }, fieldState: { error } }) => {
        const selectedOption = options.find((option) => option.value === value) ?? null;

        return (
          <>
            <BottomSheetSelect
              options={options}
              value={selectedOption}
              onChange={(option) => onChange(option?.value ?? "")}
              label={label}
              placeholder={placeholder}
              isSearchable={isSearchable}
              isClearable={isClearable}
              isDisabled={isDisabled}
              style={style}
            />
            <FormError message={error?.message} />
          </>
        );
      }}
    />
  );
};

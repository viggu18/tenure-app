import React, { useMemo, useState } from "react";
import {
  FlatList,
  Modal,
  Pressable,
  View,
  type ViewStyle,
} from "react-native";
import { useTheme } from "../../theme";
import { Input } from "./Input";
import { Text } from "./Text";

export type SelectOption = {
  label: string;
  value: string;
};

export interface BottomSheetSelectProps {
  options: SelectOption[];
  value: SelectOption | null;
  onChange: (option: SelectOption | null) => void;
  placeholder?: string;
  label?: string;
  isSearchable?: boolean;
  isClearable?: boolean;
  isDisabled?: boolean;
  noOptionsMessage?: string;
  style?: ViewStyle;
}

export const BottomSheetSelect = ({
  options,
  value,
  onChange,
  placeholder = "Select",
  label,
  isSearchable = true,
  isClearable = false,
  isDisabled = false,
  noOptionsMessage = "No options",
  style,
}: BottomSheetSelectProps) => {
  const { theme } = useTheme();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredOptions = useMemo(() => {
    if (!isSearchable || !search.trim()) return options;
    const query = search.toLowerCase();
    return options.filter((option) => option.label.toLowerCase().includes(query));
  }, [isSearchable, options, search]);

  const close = () => {
    setOpen(false);
    setSearch("");
  };

  const handleSelect = (option: SelectOption) => {
    onChange(option);
    close();
  };

  return (
    <View style={style}>
      {label ? (
        <Text variant="bodySmall" color="textSecondary" style={{ marginBottom: theme.spacing.xs }}>
          {label}
        </Text>
      ) : null}

      <Pressable
        disabled={isDisabled}
        onPress={() => setOpen(true)}
        style={{
          ...theme.inputs.default.container,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: isDisabled ? 0.6 : 1,
        }}
      >
        <Text variant="bodySmall" color={value ? "textPrimary" : "textMuted"}>
          {value?.label || placeholder}
        </Text>
        <Text variant="bodySmall" color="textSecondary">v</Text>
      </Pressable>

      <Modal transparent visible={open} animationType="slide" onRequestClose={close}>
        <Pressable
          onPress={close}
          style={{
            flex: 1,
            backgroundColor: theme.colors.overlay,
            justifyContent: "flex-end",
          }}
        >
          <Pressable
            onPress={() => undefined}
            style={{
              backgroundColor: theme.colors.surface,
              borderTopLeftRadius: theme.radius.xl,
              borderTopRightRadius: theme.radius.xl,
              padding: theme.spacing.md,
              maxHeight: "70%",
            }}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: theme.spacing.md,
              }}
            >
              <Text variant="title">Select</Text>
              <Pressable onPress={close}>
                <Text variant="bodySmall" color="textSecondary">Close</Text>
              </Pressable>
            </View>

            {isSearchable ? (
              <Input
                value={search}
                onChangeText={setSearch}
                placeholder="Search"
                style={{ marginBottom: theme.spacing.md }}
              />
            ) : null}

            {isClearable && value ? (
              <Pressable
                onPress={() => {
                  onChange(null);
                  close();
                }}
                style={{ marginBottom: theme.spacing.sm }}
              >
                <Text variant="bodySmall" color="primary">Clear selection</Text>
              </Pressable>
            ) : null}

            {filteredOptions.length ? (
              <FlatList
                data={filteredOptions}
                keyExtractor={(item) => item.value}
                renderItem={({ item }) => {
                  const selected = value?.value === item.value;
                  return (
                    <Pressable
                      onPress={() => handleSelect(item)}
                      style={{
                        paddingVertical: theme.spacing.sm,
                        paddingHorizontal: theme.spacing.sm,
                        borderRadius: theme.radius.md,
                        backgroundColor: selected ? theme.colors.primarySoft : "transparent",
                        marginBottom: theme.spacing.xs,
                      }}
                    >
                      <Text variant="body" color={selected ? "primary" : "textPrimary"}>
                        {item.label}
                      </Text>
                    </Pressable>
                  );
                }}
              />
            ) : (
              <Text variant="bodySmall" color="textSecondary">{noOptionsMessage}</Text>
            )}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

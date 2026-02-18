import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Persona } from "../types";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  personas: Persona[];
  selectedIds: string[];
  onChange: (next: string[]) => void;
};

export const InterestSelector: React.FC<Props> = ({ personas, selectedIds, onChange }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const toggle = (id: string) => {
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((item) => item !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  return (
    <View style={styles.container}>
      {personas.map((persona) => {
        const active = selectedIds.includes(persona.id);
        return (
          <Pressable
            key={persona.id}
            onPress={() => toggle(persona.id)}
            style={[styles.chip, active && styles.chipActive]}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>
              {persona.name}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: theme.spacing.md,
  },
  chip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.surface,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  chipActive: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  chipText: {
    color: theme.colors.textPrimary,
  },
  chipTextActive: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
});

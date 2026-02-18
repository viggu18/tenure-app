import React, { useState, useMemo } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

type Props = {
  value?: string | null;
  onChange: (uri: string | null) => void;
};

export const AvatarPicker: React.FC<Props> = ({ value, onChange }) => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    setIsLoading(true);
    try {
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) return;

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.7,
      });

      if (!result.canceled && result.assets?.[0]?.uri) {
        onChange(result.assets[0].uri);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={pickImage} style={styles.button}>
        <Image
          source={value ? { uri: value } : require("../../../../assets/icon.png")}
          style={styles.avatar}
        />
        <Text style={styles.text}>{isLoading ? "Loading..." : "Change avatar"}</Text>
      </Pressable>
    </View>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    marginBottom: theme.spacing.md,
  },
  button: {
    alignItems: "center",
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: theme.colors.primarySoft,
    marginBottom: theme.spacing.sm,
  },
  text: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
});

import React, { useEffect, useMemo, useState } from "react";
import { ActivityIndicator, ScrollView, StyleSheet, Text, TextInput, View, Pressable } from "react-native";
import { useAuth } from "../../auth/AuthProvider";
import { AvatarPicker } from "../components/AvatarPicker";
import { InterestSelector } from "../components/InterestSelector";
import { RateInput } from "../components/RateInput";
import { useProfile } from "../useProfile";
import { useTheme } from "../../../theme";
import type { AppTheme } from "../../../theme";

export const ProfileScreen: React.FC = () => {
  const { theme } = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  const { logout, user } = useAuth();
  const { profile, companionProfile, personas, isLoading, error, loadPersonas, loadCompanionProfile, saveProfile, saveInterests, saveCompanionProfile } = useProfile();

  const [fullName, setFullName] = useState(profile?.fullName ?? "");
  const [bio, setBio] = useState(profile?.bio ?? "");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(profile?.avatarUrl ?? null);
  const [headline, setHeadline] = useState(companionProfile?.headline ?? "");
  const [rate, setRate] = useState(companionProfile?.hourlyRate?.toString() ?? "");
  const [currency, setCurrency] = useState(companionProfile?.currency ?? "USD");
  const [interestIds, setInterestIds] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const isCompanion = user?.role === "COMPANION";

  useEffect(() => {
    void loadPersonas();
    if (isCompanion) {
      void loadCompanionProfile();
    }
  }, [loadPersonas, loadCompanionProfile, isCompanion]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName ?? "");
      setBio(profile.bio ?? "");
      setAvatarUrl(profile.avatarUrl ?? null);
    }
    if (companionProfile) {
      setHeadline(companionProfile.headline ?? "");
      setRate(companionProfile.hourlyRate?.toString() ?? "");
      setCurrency(companionProfile.currency ?? "USD");
    }
  }, [profile, companionProfile]);

  const canSave = useMemo(() => {
    if (!fullName.trim()) return false;
    if (isCompanion && !rate.trim()) return false;
    return true;
  }, [fullName, isCompanion, rate]);

  const onSave = async () => {
    if (!canSave) return;
    setSaving(true);
    try {
      await saveProfile({ fullName: fullName.trim(), bio, avatarUrl });
      if (interestIds.length > 0) {
        await saveInterests(interestIds);
      }
      if (isCompanion) {
        const hourlyRate = Number(rate);
        await saveCompanionProfile({
          headline: headline.trim(),
          hourlyRate: Number.isFinite(hourlyRate) ? hourlyRate : 0,
          currency,
        });
      }
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={theme.colors.primary} />
        <Text style={styles.helper}>Loading profile...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Profile</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <AvatarPicker value={avatarUrl} onChange={setAvatarUrl} />

      <Text style={styles.label}>Full name</Text>
      <TextInput
        value={fullName}
        onChangeText={setFullName}
        placeholder="Your name"
        style={styles.input}
      />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        value={bio}
        onChangeText={setBio}
        placeholder="Tell explorers about you"
        multiline
        style={[styles.input, styles.textArea]}
      />

      <Text style={styles.label}>Interests</Text>
      <InterestSelector personas={personas} selectedIds={interestIds} onChange={setInterestIds} />

      {isCompanion && (
        <View>
          <Text style={styles.label}>Headline</Text>
          <TextInput
            value={headline}
            onChangeText={setHeadline}
            placeholder="Friendly tour buddy"
            style={styles.input}
          />
          <RateInput value={rate} onChange={setRate} currency={currency} />
          <Text style={styles.label}>Currency</Text>
          <TextInput
            value={currency}
            onChangeText={setCurrency}
            placeholder="USD"
            style={styles.input}
          />
        </View>
      )}

      <Pressable style={[styles.button, !canSave && styles.buttonDisabled]} onPress={onSave}>
        <Text style={styles.buttonText}>{saving ? "Saving..." : "Save Changes"}</Text>
      </Pressable>

      <Pressable style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </ScrollView>
  );
};

const createStyles = (theme: AppTheme) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  content: {
    padding: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.md,
  },
  label: {
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.surface,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  logoutButton: {
    marginTop: theme.spacing.lg,
    alignItems: "center",
    paddingVertical: theme.spacing.sm,
  },
  logoutText: {
    color: theme.colors.error,
    fontWeight: "600",
  },
  error: {
    color: theme.colors.error,
    marginBottom: theme.spacing.sm,
  },
  center: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  helper: {
    marginTop: theme.spacing.sm,
    color: theme.colors.textMuted,
  },
});

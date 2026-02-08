import React, { useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useAuth } from "../AuthProvider";
import { theme } from "../../../theme/theme";

export const RegisterScreen: React.FC<any> = ({ navigation }) => {
  const { register } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"EXPLORER" | "COMPANION">("EXPLORER");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      await register({ email, password, role });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Registration failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <Text style={styles.label}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@email.com"
        style={styles.input}
      />

      <Text style={styles.label}>Password</Text>
      <TextInput
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="At least 8 characters"
        style={styles.input}
      />

      <Text style={styles.label}>I am joining as</Text>
      <View style={styles.roleRow}>
        <Pressable
          style={[styles.roleChip, role === "EXPLORER" && styles.roleChipActive]}
          onPress={() => setRole("EXPLORER")}
        >
          <Text style={[styles.roleText, role === "EXPLORER" && styles.roleTextActive]}>Explorer</Text>
        </Pressable>
        <Pressable
          style={[styles.roleChip, role === "COMPANION" && styles.roleChipActive]}
          onPress={() => setRole("COMPANION")}
        >
          <Text style={[styles.roleText, role === "COMPANION" && styles.roleTextActive]}>Companion</Text>
        </Pressable>
      </View>

      <Pressable style={styles.button} onPress={onSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.buttonText}>Register</Text>}
      </Pressable>

      <Pressable style={styles.link} onPress={() => navigation.navigate("Login")}>
        <Text style={styles.linkText}>Already have an account</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.background,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  },
  label: {
    color: theme.colors.text,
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
  roleRow: {
    flexDirection: "row",
    marginBottom: theme.spacing.md,
  },
  roleChip: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radius.sm,
    marginRight: theme.spacing.sm,
    backgroundColor: theme.colors.surface,
  },
  roleChipActive: {
    backgroundColor: theme.colors.primarySoft,
    borderColor: theme.colors.primary,
  },
  roleText: {
    color: theme.colors.text,
  },
  roleTextActive: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius.sm,
    alignItems: "center",
    marginTop: theme.spacing.md,
  },
  buttonText: {
    color: "white",
    fontWeight: "600",
  },
  link: {
    marginTop: theme.spacing.md,
    alignItems: "center",
  },
  linkText: {
    color: theme.colors.primary,
    fontWeight: "600",
  },
  error: {
    color: theme.colors.danger,
    marginBottom: theme.spacing.sm,
  },
});

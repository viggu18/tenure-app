import React, { useMemo, useRef, useState } from "react";
import {
  Animated,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  View,
  type ViewStyle,
} from "react-native";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useAuth } from "../AuthProvider";
import { useTheme } from "../../../theme";
import {
  Button,
  Card,
  FormError,
  FormInput,
  Screen,
  Text,
} from "../../../shared/components";

interface RegisterScreenProps {
  navigation: { navigate: (screen: string) => void; goBack: () => void };
}

interface RegisterFormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const RegisterScreen = ({ navigation }: RegisterScreenProps) => {
  const { register } = useAuth();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, watch, setError, formState } = useForm<RegisterFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onChange",
  });

  const passwordValue = watch("password");

  const scale = useRef(new Animated.Value(1)).current;

  const onSubmit = handleSubmit(async ({ fullName, email, password }) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 700));
      await register({ fullName, email, password });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message || "Registration failed"
        : error instanceof Error
          ? error.message
          : "Registration failed";
      setError("root", { message });
    } finally {
      setLoading(false);
    }
  });

  const onPressIn = () => {
    Animated.spring(scale, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const styles = useMemo(() => {
    return {
      container: {
        flex: 1,
        paddingVertical: theme.spacing.lg,
      } as ViewStyle,
      topSection: {
        gap: theme.spacing.sm,
        marginBottom: theme.spacing.lg,
      } as ViewStyle,
      backButton: {
        alignSelf: "flex-start",
      } as ViewStyle,
      formCard: {
        marginTop: theme.spacing.sm,
      } as ViewStyle,
      fieldSpacing: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      termsText: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      bottomSection: {
        marginTop: theme.spacing.lg,
        alignItems: "center",
      } as ViewStyle,
      loginRow: {
        flexDirection: "row",
        alignItems: "center",
      } as ViewStyle,
    };
  }, [theme]);

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Screen safe scroll>
        <View style={styles.container}>
          <View style={styles.topSection}>
            <Pressable style={styles.backButton} onPress={navigation.goBack}>
              <Text variant="bodySmall" color="textSecondary">
                Back
              </Text>
            </Pressable>
            <Text variant="h2">Create Account</Text>
            <Text variant="bodySmall" color="textSecondary">
              Join the community and start exploring.
            </Text>
          </View>

          <Card style={styles.formCard} shadow>
            <FormInput
              control={control}
              name="fullName"
              label="Full Name"
              placeholder="Your full name"
              rules={{
                required: "Full name is required",
                minLength: {
                  value: 2,
                  message: "Full name must be at least 2 characters",
                },
              }}
              style={styles.fieldSpacing}
            />

            <FormInput
              control={control}
              name="email"
              label="Email"
              placeholder="you@email.com"
              keyboardType="email-address"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              }}
              style={styles.fieldSpacing}
            />

            <FormInput
              control={control}
              name="password"
              label="Password"
              placeholder="••••••••"
              secureTextEntry
              rules={{
                required: "Password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              }}
              style={styles.fieldSpacing}
            />

            <FormInput
              control={control}
              name="confirmPassword"
              label="Confirm Password"
              placeholder="••••••••"
              secureTextEntry
              rules={{
                required: "Confirm your password",
                validate: (value) =>
                  value === passwordValue || "Passwords do not match",
              }}
              style={styles.fieldSpacing}
            />

            <FormError message={formState.errors.root?.message} />

            <Text variant="caption" color="textSecondary" style={styles.termsText}>
              By creating an account, you agree to our Terms & Conditions.
            </Text>

            <Animated.View style={{ transform: [{ scale }] }}>
              <Button
                title="Create Account"
                onPress={onSubmit}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                disabled={loading}
                loading={loading}
                fullWidth
              />
            </Animated.View>
          </Card>

          <View style={styles.bottomSection}>
            <View style={styles.loginRow}>
              <Text variant="caption" color="textSecondary">
                Already have an account?
              </Text>
              <Pressable onPress={() => navigation.navigate("Login")}>
                <Text
                  variant="caption"
                  color="primary"
                  style={{ marginLeft: theme.spacing.xs }}
                >
                  Login
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
};

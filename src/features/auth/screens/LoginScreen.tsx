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
import { LinearGradient } from "expo-linear-gradient";
import axios from "axios";
import { useAuth } from "../AuthProvider";
import { useTheme } from "../../../theme";
import { Button, Card, FormError, FormInput, Screen, Text } from "../../../shared/components";

interface LoginFormValues {
  email: string;
  password: string;
}

export const LoginScreen = ({ navigation }: { navigation: { navigate: (screen: string) => void } }) => {
  const { login } = useAuth();
  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setError,
    formState,
  } = useForm<LoginFormValues>({
    defaultValues: { email: "", password: "" },
    mode: "onChange",
  });

  const scale = useRef(new Animated.Value(1)).current;

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 650));
      await login({ email, password });
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? (error.response?.data as { message?: string } | undefined)?.message || "Login failed"
        : error instanceof Error
          ? error.message
          : "Login failed";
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
    const logoSize = theme.spacing.xxl + theme.spacing.md;

    return {
      container: {
        flex: 1,
        justifyContent: "space-between",
        paddingVertical: theme.spacing.lg,
      } as ViewStyle,
      topSection: {
        alignItems: "center",
        gap: theme.spacing.sm,
      } as ViewStyle,
      logo: {
        width: logoSize,
        height: logoSize,
        borderRadius: theme.radius.pill,
        alignItems: "center",
        justifyContent: "center",
      } as ViewStyle,
      logoInner: {
        width: theme.spacing.xl,
        height: theme.spacing.xl,
        borderRadius: theme.radius.pill,
        backgroundColor: theme.colors.primarySoft,
      } as ViewStyle,
      formCard: {
        marginTop: theme.spacing.xl,
      } as ViewStyle,
      fieldSpacing: {
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      forgotWrapper: {
        alignItems: "flex-end",
        marginBottom: theme.spacing.md,
      } as ViewStyle,
      bottomSection: {
        marginTop: theme.spacing.xl,
      } as ViewStyle,
      dividerRow: {
        flexDirection: "row",
        alignItems: "center",
        marginVertical: theme.spacing.lg,
      } as ViewStyle,
      dividerLine: {
        flex: 1,
        height: theme.spacing.xs / 4,
        backgroundColor: theme.colors.border,
      } as ViewStyle,
      dividerText: {
        marginHorizontal: theme.spacing.sm,
      } as ViewStyle,
      registerRow: {
        marginTop: theme.spacing.md,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
      } as ViewStyle,
    };
  }, [theme]);

  return (
    <Screen safe scroll={false}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View style={styles.container}>
          <View style={styles.topSection}>
            <LinearGradient
              colors={[theme.colors.primary, theme.colors.secondary]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.logo}
            >
              <View style={styles.logoInner} />
            </LinearGradient>
            <Text variant="h1">Tenure</Text>
            <Text variant="bodySmall" color="textSecondary" align="center">
              Discover new connections and experiences
            </Text>
          </View>

          <Card style={styles.formCard} shadow>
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
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              }}
              style={styles.fieldSpacing}
            />

            <FormError message={formState.errors.root?.message} />

            <View style={styles.forgotWrapper}>
              <Pressable onPress={() => navigation.navigate("ForgotPassword")}> 
                <Text variant="bodySmall" color="textSecondary">
                  Forgot password?
                </Text>
              </Pressable>
            </View>

            <Animated.View style={{ transform: [{ scale }] }}>
              <Button
                title="Login"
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
            <View style={styles.dividerRow}>
              <View style={styles.dividerLine} />
              <Text variant="caption" color="textMuted" style={styles.dividerText}>
                OR
              </Text>
              <View style={styles.dividerLine} />
            </View>

            <Button
              title="Continue with Google"
              onPress={() => undefined}
              variant="secondary"
              fullWidth
            />

            <View style={styles.registerRow}>
              <Text variant="caption" color="textSecondary">
                Don&apos;t have an account?
              </Text>
              <Pressable onPress={() => navigation.navigate("Register")}>
                <Text variant="caption" color="primary" style={{ marginLeft: theme.spacing.xs }}>
                  Register
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
};

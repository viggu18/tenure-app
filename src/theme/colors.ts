export interface AppColors {
  background: string;
  surface: string;
  card: string;
  primary: string;
  primarySoft: string;
  secondary: string;
  accent: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  error: string;
  success: string;
  warning: string;
  disabled: string;
  overlay: string;
}

export const palette = {
  primary: "#7C3AED",
  primarySoft: "#F3E8FF",
  secondary: "#EC4899",
  accent: "#06B6D4",
  success: "#10B981",
  error: "#EF4444",
  warning: "#F59E0B",
  disabled: "#9CA3AF",
  overlay: "rgba(0,0,0,0.5)",
} as const;

export const lightColors: AppColors = {
  background: "#FAFAFC",
  surface: "#FFFFFF",
  card: "#FFFFFF",
  primary: palette.primary,
  primarySoft: palette.primarySoft,
  secondary: palette.secondary,
  accent: palette.accent,
  textPrimary: "#111827",
  textSecondary: "#6B7280",
  textMuted: "#9CA3AF",
  border: "#E5E7EB",
  error: palette.error,
  success: palette.success,
  warning: palette.warning,
  disabled: palette.disabled,
  overlay: palette.overlay,
};

export const darkColors: AppColors = {
  background: "#0F172A",
  surface: "#1E293B",
  card: "#1A2234",
  primary: palette.primary,
  primarySoft: palette.primarySoft,
  secondary: palette.secondary,
  accent: palette.accent,
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textMuted: "#94A3B8",
  border: "#334155",
  error: palette.error,
  success: palette.success,
  warning: palette.warning,
  disabled: palette.disabled,
  overlay: palette.overlay,
};

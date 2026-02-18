import type { ViewStyle } from "react-native";
import type { AppColors } from "./colors";

export interface Shadows {
  card: ViewStyle;
  modal: ViewStyle;
  dropdown: ViewStyle;
}

export const createShadows = (colors: AppColors): Shadows => ({
  card: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 2,
  },
  modal: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 6,
  },
  dropdown: {
    shadowColor: colors.textPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 4,
  },
});

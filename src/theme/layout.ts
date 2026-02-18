import type { Spacing } from "./spacing";

export interface Layout {
  screenPadding: number;
  gutter: number;
  maxWidth: number;
  headerHeight: number;
  tabBarHeight: number;
}

export const createLayout = (spacing: Spacing): Layout => ({
  screenPadding: spacing.md,
  gutter: spacing.lg,
  maxWidth: 640,
  headerHeight: 56,
  tabBarHeight: 64,
});

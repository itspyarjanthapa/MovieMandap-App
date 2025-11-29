export const Colors = {
  light: {
    primary: "#FF6B35",
    primaryDark: "#E85A2A",
    background: "#FFFFFF",
    surface: "#F5F5F5",
    surfaceVariant: "#EEEEEE",
    text: "#1A1A1A",
    textSecondary: "#666666",
    textTertiary: "#999999",
    border: "#E0E0E0",
    error: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
    overlay: "rgba(0, 0, 0, 0.5)",
    card: "#FFFFFF",
    rating: "#FFB800",
  },
  dark: {
    primary: "#FF6B35",
    primaryDark: "#E85A2A",
    background: "#0F0F0F",
    surface: "#1A1A1A",
    surfaceVariant: "#252525",
    text: "#FFFFFF",
    textSecondary: "#B3B3B3",
    textTertiary: "#808080",
    border: "#2A2A2A",
    error: "#EF4444",
    success: "#10B981",
    warning: "#F59E0B",
    overlay: "rgba(0, 0, 0, 0.7)",
    card: "#1F1F1F",
    rating: "#FFB800",
  },
};

export type Theme = typeof Colors.light;

export default Colors;

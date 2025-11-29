import { Colors, Theme } from "@/constants/colors";
import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { useColorScheme } from "react-native";

type ThemeMode = "light" | "dark" | "system";

export const [ThemeProvider, useTheme] = createContextHook(() => {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const stored = await AsyncStorage.getItem("theme_preference");
      if (stored && (stored === "light" || stored === "dark" || stored === "system")) {
        setThemeMode(stored as ThemeMode);
      }
    } catch (error) {
      console.error("Failed to load theme preference:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveThemePreference = async (mode: ThemeMode) => {
    try {
      await AsyncStorage.setItem("theme_preference", mode);
    } catch (error) {
      console.error("Failed to save theme preference:", error);
    }
  };

  const setTheme = (mode: ThemeMode) => {
    setThemeMode(mode);
    saveThemePreference(mode);
  };

  const getActiveTheme = (): Theme => {
    if (themeMode === "system") {
      return systemColorScheme === "dark" ? Colors.dark : Colors.light;
    }
    return themeMode === "dark" ? Colors.dark : Colors.light;
  };

  const isDark = () => {
    if (themeMode === "system") {
      return systemColorScheme === "dark";
    }
    return themeMode === "dark";
  };

  return {
    themeMode,
    setTheme,
    theme: getActiveTheme(),
    isDark: isDark(),
    isLoading,
  };
});

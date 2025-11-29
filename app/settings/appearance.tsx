import { useTheme } from "@/contexts/ThemeContext";
import { useRouter } from "expo-router";
import { Check, ChevronLeft, Moon, Smartphone, Sun } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AppearanceScreen() {
  const { theme, themeMode, setTheme } = useTheme();
  const router = useRouter();

  const themeOptions = [
    {
      mode: "system" as const,
      icon: Smartphone,
      label: "System Default",
      description: "Follow system settings",
    },
    {
      mode: "light" as const,
      icon: Sun,
      label: "Light Mode",
      description: "Always use light theme",
    },
    {
      mode: "dark" as const,
      icon: Moon,
      label: "Dark Mode",
      description: "Always use dark theme",
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <SafeAreaView edges={["top"]} style={{ backgroundColor: theme.background }}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <ChevronLeft size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Appearance</Text>
          <View style={{ width: 40 }} />
        </View>
      </SafeAreaView>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
          THEME
        </Text>

        <View style={styles.optionsContainer}>
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const isSelected = themeMode === option.mode;

            return (
              <TouchableOpacity
                key={option.mode}
                style={[
                  styles.optionItem,
                  { backgroundColor: theme.surface },
                  isSelected && { borderWidth: 2, borderColor: theme.primary },
                ]}
                onPress={() => setTheme(option.mode)}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: theme.primary }]}>
                  <Icon size={24} color="#FFFFFF" />
                </View>
                <View style={styles.optionContent}>
                  <Text style={[styles.optionLabel, { color: theme.text }]}>
                    {option.label}
                  </Text>
                  <Text style={[styles.optionDescription, { color: theme.textSecondary }]}>
                    {option.description}
                  </Text>
                </View>
                {isSelected && (
                  <View style={[styles.checkContainer, { backgroundColor: theme.primary }]}>
                    <Check size={18} color="#FFFFFF" />
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.previewSection}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            PREVIEW
          </Text>
          <View style={[styles.previewCard, { backgroundColor: theme.surface }]}>
            <View style={styles.previewHeader}>
              <View style={[styles.previewAvatar, { backgroundColor: theme.primary }]} />
              <View style={styles.previewInfo}>
                <View style={[styles.previewText, { backgroundColor: theme.text }]} />
                <View style={[styles.previewTextSmall, { backgroundColor: theme.textSecondary }]} />
              </View>
            </View>
            <View style={[styles.previewContent, { backgroundColor: theme.background }]} />
          </View>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600" as const,
    marginTop: 24,
    marginBottom: 12,
    paddingHorizontal: 4,
  },
  optionsContainer: {
    gap: 12,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  optionContent: {
    flex: 1,
    gap: 4,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  optionDescription: {
    fontSize: 13,
  },
  checkContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  previewSection: {
    marginTop: 16,
  },
  previewCard: {
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  previewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  previewInfo: {
    flex: 1,
    gap: 6,
  },
  previewText: {
    height: 12,
    borderRadius: 6,
    width: "60%",
  },
  previewTextSmall: {
    height: 10,
    borderRadius: 5,
    width: "40%",
  },
  previewContent: {
    height: 80,
    borderRadius: 12,
  },
  bottomSpacing: {
    height: 40,
  },
});

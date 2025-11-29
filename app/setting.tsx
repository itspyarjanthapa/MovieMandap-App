import { useTheme } from "@/contexts/ThemeContext";
import { useRouter } from "expo-router";
import { Bell, ChevronLeft, ChevronRight, Palette, User, Users } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const settingsItems = [
    {
      icon: User,
      label: "Edit Profile",
      description: "Update your personal information",
      onPress: () => router.push("/settings/edit-profile"),
      iconBg: theme.primary,
    },
    {
      icon: Palette,
      label: "Appearance",
      description: "Customize your app theme",
      onPress: () => router.push("/settings/appearance"),
      iconBg: theme.primary,
    },
    {
      icon: Bell,
      label: "Notifications",
      description: "Manage your notifications",
      onPress: () => router.push("/settings/notifications"),
      iconBg: theme.primary,
    },
    {
      icon: Users,
      label: "Find Friends",
      description: "Discover users to follow",
      onPress: () => router.push("/settings/find-friends"),
      iconBg: theme.primary,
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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Settings</Text>
          <View style={{ width: 40 }} />
        </View>
      </SafeAreaView>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={index}
                style={[styles.settingItem, { backgroundColor: theme.surface }]}
                onPress={item.onPress}
                activeOpacity={0.7}
              >
                <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
                  <Icon size={22} color="#FFFFFF" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingLabel, { color: theme.text }]}>
                    {item.label}
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                    {item.description}
                  </Text>
                </View>
                <ChevronRight size={20} color={theme.textSecondary} />
              </TouchableOpacity>
            );
          })}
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
  },
  section: {
    paddingHorizontal: 20,
    gap: 12,
    paddingTop: 8,
  },
  settingItem: {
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
  settingContent: {
    flex: 1,
    gap: 4,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  settingDescription: {
    fontSize: 13,
  },
  bottomSpacing: {
    height: 40,
  },
});

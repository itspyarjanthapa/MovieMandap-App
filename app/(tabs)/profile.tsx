import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronRight, HelpCircle, LogOut, MessageSquare, Settings, User } from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const { theme } = useTheme();
  const { currentUser, logout, follows } = useApp();
  const router = useRouter();

  const menuItems = [
    {
      icon: User,
      label: "Personal Information",
      onPress: () => console.log("Personal Information"),
      iconBg: theme.primary,
    },
    {
      icon: MessageSquare,
      label: "My Reviews",
      onPress: () => console.log("My Reviews"),
      iconBg: theme.primary,
    },
    {
      icon: HelpCircle,
      label: "Help & Support",
      onPress: () => console.log("Help & Support"),
      iconBg: theme.primary,
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push("/setting")}
        >
          <Settings size={24} color={theme.text} />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: currentUser.avatar }} style={styles.avatar} contentFit="cover" />
        </View>
        <Text style={[styles.name, { color: theme.text }]}>{currentUser.name}</Text>
        <Text style={[styles.username, { color: theme.textSecondary }]}>
          {currentUser.username}
        </Text>
      </View>

      <View style={[styles.statsCard, { backgroundColor: theme.surface }]}>
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.text }]}>{follows.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Following</Text>
        </View>
        <View style={[styles.statDivider, { backgroundColor: theme.background }]} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, { color: theme.text }]}>3.2M</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Followers</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <TouchableOpacity
              key={index}
              style={[styles.menuItem, { backgroundColor: theme.surface }]}
              onPress={item.onPress}
              activeOpacity={0.7}
            >
              <View style={[styles.menuIconContainer, { backgroundColor: item.iconBg }]}>
                <Icon size={20} color="#FFFFFF" />
              </View>
              <Text style={[styles.menuLabel, { color: theme.text }]}>{item.label}</Text>
              <ChevronRight size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[styles.menuItem, { backgroundColor: theme.surface }]}
          onPress={() => {
            logout();
            router.replace("/welcome");
          }}
          activeOpacity={0.7}
          testID="logout-button"
        >
          <View style={[styles.menuIconContainer, { backgroundColor: "#FF4444" }]}>
            <LogOut size={20} color="#FFFFFF" />
          </View>
          <Text style={[styles.menuLabel, { color: "#FF4444" }]}>Log Out</Text>
          <View style={{ width: 20 }} />
        </TouchableOpacity>
      </View>

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  settingsButton: {
    padding: 8,
  },
  profileSection: {
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 16,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: "#FF6B35",
  },
  avatar: {
    width: "100%",
    height: "100%",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold" as const,
    marginBottom: 4,
  },
  username: {
    fontSize: 16,
  },
  statsCard: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginBottom: 32,
    padding: 24,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "space-around",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 40,
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold" as const,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
  },
  menuSection: {
    paddingHorizontal: 20,
    gap: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600" as const,
  },
  bottomSpacing: {
    height: 40,
  },
});

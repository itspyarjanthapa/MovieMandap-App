import { useTheme } from "@/contexts/ThemeContext";
import { useRouter } from "expo-router";
import { Bell, ChevronLeft, Film, Heart, MessageSquare, UserPlus } from "lucide-react-native";
import { useState } from "react";
import { ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotificationsScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const [pushEnabled, setPushEnabled] = useState(true);
  const [reviewReplies, setReviewReplies] = useState(true);
  const [likes, setLikes] = useState(true);
  const [newFollowers, setNewFollowers] = useState(true);
  const [movieReleases, setMovieReleases] = useState(false);

  const notificationSettings = [
    {
      icon: Bell,
      label: "Push Notifications",
      description: "Enable all push notifications",
      value: pushEnabled,
      onValueChange: setPushEnabled,
    },
    {
      icon: MessageSquare,
      label: "Review Replies",
      description: "When someone replies to your reviews",
      value: reviewReplies,
      onValueChange: setReviewReplies,
      disabled: !pushEnabled,
    },
    {
      icon: Heart,
      label: "Likes",
      description: "When someone likes your reviews",
      value: likes,
      onValueChange: setLikes,
      disabled: !pushEnabled,
    },
    {
      icon: UserPlus,
      label: "New Followers",
      description: "When someone follows you",
      value: newFollowers,
      onValueChange: setNewFollowers,
      disabled: !pushEnabled,
    },
    {
      icon: Film,
      label: "Movie Releases",
      description: "Get notified about new movie releases",
      value: movieReleases,
      onValueChange: setMovieReleases,
      disabled: !pushEnabled,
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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Notifications</Text>
          <View style={{ width: 40 }} />
        </View>
      </SafeAreaView>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.section}>
          {notificationSettings.map((setting, index) => {
            const Icon = setting.icon;
            const isDisabled = setting.disabled || false;

            return (
              <View
                key={index}
                style={[
                  styles.settingItem,
                  { backgroundColor: theme.surface },
                  isDisabled && { opacity: 0.5 },
                ]}
              >
                <View style={[styles.iconContainer, { backgroundColor: theme.primary }]}>
                  <Icon size={22} color="#FFFFFF" />
                </View>
                <View style={styles.settingContent}>
                  <Text style={[styles.settingLabel, { color: theme.text }]}>
                    {setting.label}
                  </Text>
                  <Text style={[styles.settingDescription, { color: theme.textSecondary }]}>
                    {setting.description}
                  </Text>
                </View>
                <Switch
                  value={setting.value}
                  onValueChange={setting.onValueChange}
                  disabled={isDisabled}
                  trackColor={{ false: theme.border, true: theme.primary }}
                  thumbColor="#FFFFFF"
                />
              </View>
            );
          })}
        </View>

        <View style={styles.infoSection}>
          <Text style={[styles.infoText, { color: theme.textSecondary }]}>
            You can manage your notification preferences at any time. We&apos;ll send you notifications based on your activity and interests.
          </Text>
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
    paddingTop: 8,
    gap: 12,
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
  infoSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  bottomSpacing: {
    height: 40,
  },
});

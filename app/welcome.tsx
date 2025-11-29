import { useTheme } from "@/contexts/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Film } from "lucide-react-native";
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <LinearGradient
        colors={[theme.primary, theme.primaryDark]}
        style={styles.topGradient}
      />

      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={[styles.logoCircle, { backgroundColor: "#FFFFFF20" }]}>
            <Film size={60} color="#FFFFFF" />
          </View>
          <Text style={styles.appName}>moviemandap</Text>
          <Text style={[styles.tagline, { color: theme.textSecondary }]}>
            Your personal movie companion
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton, { backgroundColor: theme.primary }]}
            onPress={() => router.push("/login")}
            testID="login-button"
          >
            <Text style={styles.primaryButtonText}>Log In</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.secondaryButton,
              { borderColor: theme.border, backgroundColor: theme.surface },
            ]}
            onPress={() => router.push("/signup")}
            testID="signup-button"
          >
            <Text style={[styles.secondaryButtonText, { color: theme.text }]}>Sign Up</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.guestButton}
            onPress={() => router.replace("/(tabs)")}
            testID="guest-button"
          >
            <Text style={[styles.guestButtonText, { color: theme.textSecondary }]}>
              Continue as Guest
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  topGradient: {
    position: "absolute" as const,
    top: 0,
    left: 0,
    right: 0,
    height: height * 0.4,
  },
  content: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 120,
    paddingBottom: 60,
    paddingHorizontal: 30,
  },
  logoContainer: {
    alignItems: "center",
  },
  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  appName: {
    fontSize: 40,
    fontWeight: "bold" as const,
    color: "#FFFFFF",
    marginBottom: 8,
  },
  tagline: {
    fontSize: 16,
  },
  buttonContainer: {
    gap: 16,
  },
  button: {
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButton: {},
  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold" as const,
  },
  secondaryButton: {
    borderWidth: 2,
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: "bold" as const,
  },
  guestButton: {
    marginTop: 8,
    padding: 12,
    alignItems: "center",
  },
  guestButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
});

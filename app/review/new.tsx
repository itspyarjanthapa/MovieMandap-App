import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { getMovieById } from "@/mocks/movies";
import type { Review } from "@/mocks/reviews";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft } from "lucide-react-native";
import { useState } from "react";
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function NewReviewScreen() {
  const { movieId } = useLocalSearchParams<{ movieId: string }>();
  const { theme } = useTheme();
  const router = useRouter();
  const { addReview, currentUser } = useApp();

  const movie = getMovieById(movieId!);

  const [content, setContent] = useState("");

  const handleSubmit = () => {
    if (content.trim().length < 10) {
      alert("Review must be at least 10 characters long");
      return;
    }

    const newReview: Review = {
      id: `r-${Date.now()}`,
      movieId: movieId!,
      userId: currentUser.id,
      rating: 0,
      content: content.trim(),
      timestamp: new Date(),
      likes: 0,
      replies: [],
    };

    addReview(newReview);
    router.back();
  };

  if (!movie) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>Movie not found</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ headerShown: false }} />
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <View style={[styles.header, { backgroundColor: theme.background }]}>
          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: theme.surface }]}
            onPress={() => router.back()}
            testID="back-button"
          >
            <ArrowLeft size={24} color={theme.text} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: theme.text }]}>Write Review</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.movieInfo, { backgroundColor: theme.surface }]}>
            <Text style={[styles.movieTitle, { color: theme.text }]} numberOfLines={2}>
              {movie.title}
            </Text>
            <Text style={[styles.movieYear, { color: theme.textSecondary }]}>
              {movie.year} • {movie.genres.join(", ")}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Your Review</Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: theme.surface,
                  color: theme.text,
                  borderColor: theme.surface,
                },
              ]}
              placeholder="Share your thoughts about this movie..."
              placeholderTextColor={theme.textSecondary}
              multiline
              numberOfLines={10}
              value={content}
              onChangeText={setContent}
              textAlignVertical="top"
              testID="review-input"
            />
            <Text style={[styles.charCount, { color: theme.textSecondary }]}>
              {content.length} characters
            </Text>
          </View>
        </ScrollView>

        <View style={[styles.footer, { backgroundColor: theme.background, borderTopColor: theme.surface }]}>
          <TouchableOpacity
            style={[styles.cancelButton, { backgroundColor: theme.surface }]}
            onPress={() => router.back()}
          >
            <Text style={[styles.cancelButtonText, { color: theme.text }]}>Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.submitButton,
              { backgroundColor: content.length >= 10 ? theme.primary : theme.surface },
            ]}
            onPress={handleSubmit}
            disabled={content.length < 10}
            testID="submit-button"
          >
            <Text
              style={[
                styles.submitButtonText,
                { color: content.length >= 10 ? "#FFFFFF" : theme.textSecondary },
              ]}
            >
              Submit Review
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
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
    paddingTop: 60,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,0,0,0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
  },
  scrollContent: {
    padding: 20,
  },
  movieInfo: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
  },
  movieTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
    marginBottom: 4,
  },
  movieYear: {
    fontSize: 14,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold" as const,
    marginBottom: 16,
  },
  input: {
    minHeight: 200,
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    borderWidth: 1,
  },
  charCount: {
    fontSize: 12,
    marginTop: 8,
    textAlign: "right",
  },
  footer: {
    flexDirection: "row",
    gap: 12,
    padding: 20,
    borderTopWidth: 1,
  },
  cancelButton: {
    flex: 1,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  submitButton: {
    flex: 2,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: "bold" as const,
  },
  errorText: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
});

import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { getMovieById } from "@/mocks/movies";
import { getReviewsByMovieId } from "@/mocks/reviews";
import { getUserById } from "@/mocks/users";
import { ResizeMode, Video } from "expo-av";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
    ArrowLeft,
    Calendar,
    Clock,
    Heart,
    MessageCircle,
    ThumbsUp,
} from "lucide-react-native";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";



export default function MovieDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { theme } = useTheme();
  const router = useRouter();
  const { isFavorite, toggleFavorite, isReviewLiked, toggleLikeReview } = useApp();

  const movie = getMovieById(id!);
  const reviews = getReviewsByMovieId(id!);



  if (!movie) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        <Text style={[styles.errorText, { color: theme.text }]}>Movie not found</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerContainer}>
          <Image source={{ uri: movie.backdrop }} style={styles.backdrop} contentFit="cover" />
          <View style={[styles.headerOverlay, { backgroundColor: theme.overlay }]} />

          <TouchableOpacity
            style={[styles.backButton, { backgroundColor: theme.surface + "DD" }]}
            onPress={() => router.back()}
            testID="back-button"
          >
            <ArrowLeft size={24} color={theme.text} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.favoriteHeaderButton, { backgroundColor: theme.surface + "DD" }]}
            onPress={() => toggleFavorite(movie.id)}
            testID="favorite-button"
          >
            <Heart
              size={24}
              fill={isFavorite(movie.id) ? theme.primary : "transparent"}
              color={isFavorite(movie.id) ? theme.primary : theme.text}
            />
          </TouchableOpacity>
        </View>

        <View style={[styles.content, { backgroundColor: theme.background }]}>
          <Text style={[styles.title, { color: theme.text }]}>{movie.title}</Text>

          <View style={styles.metadata}>
            <View style={styles.metadataItem}>
              <Calendar size={16} color={theme.textSecondary} />
              <Text style={[styles.metadataText, { color: theme.textSecondary }]}>
                {movie.year}
              </Text>
            </View>
            <View style={styles.metadataItem}>
              <Clock size={16} color={theme.textSecondary} />
              <Text style={[styles.metadataText, { color: theme.textSecondary }]}>
                {movie.duration} min
              </Text>
            </View>
          </View>

          <View style={styles.genres}>
            {movie.genres.map((genre, index) => (
              <View key={index} style={[styles.genreTag, { backgroundColor: theme.surface }]}>
                <Text style={[styles.genreText, { color: theme.text }]}>{genre}</Text>
              </View>
            ))}
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Trailer</Text>
            <View style={styles.videoContainer}>
              <Video
                source={{ uri: movie.trailerUrl }}
                style={styles.video}
                useNativeControls
                resizeMode={ResizeMode.CONTAIN}
                testID="trailer-video"
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Synopsis</Text>
            <Text style={[styles.description, { color: theme.textSecondary }]}>
              {movie.description}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Director</Text>
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {movie.director}
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>Cast</Text>
            <Text style={[styles.infoText, { color: theme.textSecondary }]}>
              {movie.cast.join(", ")}
            </Text>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={[styles.sectionTitle, { color: theme.text }]}>
                Reviews ({reviews.length})
              </Text>
              <TouchableOpacity
                onPress={() => router.push(`/review/new?movieId=${movie.id}` as any)}
                testID="write-review-button"
              >
                <Text style={[styles.writeReviewButton, { color: theme.primary }]}>
                  Write Review
                </Text>
              </TouchableOpacity>
            </View>

            {reviews.map((review) => {
              const user = getUserById(review.userId);
              if (!user) return null;

              return (
                <TouchableOpacity
                  key={review.id}
                  style={[styles.reviewCard, { backgroundColor: theme.surface }]}
                  onPress={() => router.push(`/review/${review.id}` as any)}
                  activeOpacity={0.8}
                  testID={`review-${review.id}`}
                >
                  <View style={styles.reviewHeader}>
                    <Image source={{ uri: user.avatar }} style={styles.reviewAvatar} />
                    <View style={styles.reviewUserInfo}>
                      <Text style={[styles.reviewUserName, { color: theme.text }]}>
                        {user.name}
                      </Text>
                      <Text style={[styles.reviewUsername, { color: theme.textSecondary }]}>
                        {user.username}
                      </Text>
                    </View>
                  </View>

                  <Text style={[styles.reviewContent, { color: theme.textSecondary }]} numberOfLines={3}>
                    {review.content}
                  </Text>

                  <View style={styles.reviewActions}>
                    <TouchableOpacity
                      style={styles.reviewAction}
                      onPress={(e) => {
                        e.stopPropagation();
                        toggleLikeReview(review.id);
                      }}
                    >
                      <ThumbsUp
                        size={16}
                        fill={isReviewLiked(review.id) ? theme.primary : "transparent"}
                        color={isReviewLiked(review.id) ? theme.primary : theme.textSecondary}
                      />
                      <Text
                        style={[
                          styles.reviewActionText,
                          {
                            color: isReviewLiked(review.id)
                              ? theme.primary
                              : theme.textSecondary,
                          },
                        ]}
                      >
                        {review.likes + (isReviewLiked(review.id) ? 1 : 0)}
                      </Text>
                    </TouchableOpacity>

                    <View style={styles.reviewAction}>
                      <MessageCircle size={16} color={theme.textSecondary} />
                      <Text style={[styles.reviewActionText, { color: theme.textSecondary }]}>
                        {review.replies.length}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={styles.bottomSpacing} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerContainer: {
    height: 300,
    position: "relative" as const,
  },
  backdrop: {
    width: "100%",
    height: "100%",
  },
  headerOverlay: {
    position: "absolute" as const,
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },
  backButton: {
    position: "absolute" as const,
    top: 50,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteHeaderButton: {
    position: "absolute" as const,
    top: 50,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    marginTop: -20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold" as const,
    marginBottom: 12,
  },
  metadata: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 16,
  },
  metadataItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  metadataText: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  genres: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 24,
  },
  genreTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  genreText: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
  },
  writeReviewButton: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  videoContainer: {
    width: "100%",
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative" as const,
  },
  video: {
    width: "100%",
    height: "100%",
  },

  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  infoText: {
    fontSize: 16,
    lineHeight: 24,
  },
  reviewCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  reviewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  reviewAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  reviewUserInfo: {
    flex: 1,
    marginLeft: 12,
  },
  reviewUserName: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  reviewUsername: {
    fontSize: 14,
  },
  reviewContent: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  reviewActions: {
    flexDirection: "row",
    gap: 20,
  },
  reviewAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  reviewActionText: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  errorText: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 100,
  },
  bottomSpacing: {
    height: 40,
  },
});

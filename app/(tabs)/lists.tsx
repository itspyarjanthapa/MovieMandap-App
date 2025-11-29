import { useTheme } from "@/contexts/ThemeContext";
import { MOVIES } from "@/mocks/movies";
import { REVIEWS } from "@/mocks/reviews";
import { USERS } from "@/mocks/users";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { MessageCircle, ThumbsUp, User as UserIcon } from "lucide-react-native";
import { useMemo } from "react";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width - 40;

export default function ListsScreen() {
  const { theme } = useTheme();
  const router = useRouter();

  const topReviewers = useMemo(() => {
    const reviewCounts = new Map<string, number>();
    REVIEWS.forEach((review) => {
      reviewCounts.set(review.userId, (reviewCounts.get(review.userId) || 0) + 1);
    });

    return USERS.map((user) => ({
      ...user,
      reviewCount: reviewCounts.get(user.id) || 0,
    }))
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 5);
  }, []);

  const recommendedMovies = useMemo(() => {
    const movieScores = new Map<string, { totalRating: number; count: number; likes: number }>();

    REVIEWS.forEach((review) => {
      const current = movieScores.get(review.movieId) || { totalRating: 0, count: 0, likes: 0 };
      movieScores.set(review.movieId, {
        totalRating: current.totalRating + review.rating,
        count: current.count + 1,
        likes: current.likes + review.likes,
      });
    });

    const scoredMovies = Array.from(movieScores.entries())
      .map(([movieId, stats]) => {
        const movie = MOVIES.find((m) => m.id === movieId);
        if (!movie) return null;
        return {
          ...movie,
          avgRating: stats.totalRating / stats.count,
          reviewCount: stats.count,
          totalLikes: stats.likes,
          score: (stats.totalRating / stats.count) * 0.5 + stats.likes * 0.5,
        };
      })
      .filter((m) => m !== null) as ((typeof MOVIES)[0] & {
      avgRating: number;
      reviewCount: number;
      totalLikes: number;
      score: number;
    })[];

    return scoredMovies.sort((a, b) => b.score - a.score).slice(0, 10);
  }, []);

  const renderTopReviewer = (
    user: (typeof USERS)[0] & { reviewCount: number },
    index: number
  ) => (
    <View key={user.id} style={[styles.reviewerCard, { backgroundColor: theme.surface }]}>
      <View style={styles.reviewerRank}>
        <View
          style={[
            styles.rankBadge,
            {
              backgroundColor:
                index === 0
                  ? "#FFD700"
                  : index === 1
                  ? "#C0C0C0"
                  : index === 2
                  ? "#CD7F32"
                  : theme.primary,
            },
          ]}
        >
          <Text style={styles.rankText}>{index + 1}</Text>
        </View>
      </View>
      <Image source={{ uri: user.avatar }} style={styles.reviewerAvatar} contentFit="cover" />
      <View style={styles.reviewerInfo}>
        <Text style={[styles.reviewerName, { color: theme.text }]} numberOfLines={1}>
          {user.name}
        </Text>
        <Text style={[styles.reviewerUsername, { color: theme.textSecondary }]}>
          {user.username}
        </Text>
        <View style={styles.reviewerStats}>
          <View style={styles.reviewerStat}>
            <MessageCircle size={14} color={theme.primary} />
            <Text style={[styles.reviewerStatText, { color: theme.textSecondary }]}>
              {user.reviewCount} reviews
            </Text>
          </View>
          <View style={styles.reviewerStat}>
            <UserIcon size={14} color={theme.textSecondary} />
            <Text style={[styles.reviewerStatText, { color: theme.textSecondary }]}>
              {user.followers} followers
            </Text>
          </View>
        </View>
      </View>
    </View>
  );

  const renderRecommendedMovie = (
    movie: (typeof MOVIES)[0] & {
      avgRating: number;
      reviewCount: number;
      totalLikes: number;
    }
  ) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.movieCard, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
    >
      <Image source={{ uri: movie.poster }} style={styles.moviePoster} contentFit="cover" />
      <View style={styles.movieInfo}>
        <Text style={[styles.movieTitle, { color: theme.text }]} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={[styles.movieGenres, { color: theme.textSecondary }]} numberOfLines={1}>
          {movie.genres.join(" • ")}
        </Text>
        <View style={styles.movieStats}>
          <View style={styles.movieStat}>
            <MessageCircle size={14} color={theme.primary} />
            <Text style={[styles.movieStatText, { color: theme.textSecondary }]}>
              {movie.reviewCount} reviews
            </Text>
          </View>
          <View style={styles.movieStat}>
            <ThumbsUp size={14} color={theme.primary} />
            <Text style={[styles.movieStatText, { color: theme.textSecondary }]}>
              {movie.totalLikes} likes
            </Text>
          </View>
        </View>
        <View style={[styles.avgRatingBadge, { backgroundColor: theme.primary }]}>
          <Text style={styles.avgRatingText}>★ {movie.avgRating.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Top Lists</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
          Curated by our most active reviewers
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Top Reviewers</Text>
        <Text style={[styles.sectionDescription, { color: theme.textSecondary }]}>
          Users with the most movie reviews
        </Text>
        <View style={styles.reviewersList}>{topReviewers.map(renderTopReviewer)}</View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Recommended by Community</Text>
        <Text style={[styles.sectionDescription, { color: theme.textSecondary }]}>
          Most reviewed and liked movies
        </Text>
        <View style={styles.moviesList}>{recommendedMovies.map(renderRecommendedMovie)}</View>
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
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "bold" as const,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
    marginBottom: 4,
    paddingHorizontal: 20,
  },
  sectionDescription: {
    fontSize: 14,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  reviewersList: {
    paddingHorizontal: 20,
    gap: 12,
  },
  reviewerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 16,
    gap: 12,
  },
  reviewerRank: {
    alignItems: "center",
    justifyContent: "center",
  },
  rankBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  rankText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold" as const,
  },
  reviewerAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  reviewerInfo: {
    flex: 1,
    gap: 4,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: "bold" as const,
  },
  reviewerUsername: {
    fontSize: 14,
  },
  reviewerStats: {
    flexDirection: "row",
    gap: 16,
    marginTop: 4,
  },
  reviewerStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reviewerStatText: {
    fontSize: 12,
  },
  moviesList: {
    paddingHorizontal: 20,
    gap: 16,
  },
  movieCard: {
    flexDirection: "row",
    borderRadius: 12,
    overflow: "hidden",
    gap: 12,
  },
  moviePoster: {
    width: 100,
    height: 150,
    borderRadius: 12,
  },
  movieInfo: {
    flex: 1,
    paddingVertical: 4,
    gap: 8,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: "bold" as const,
  },
  movieGenres: {
    fontSize: 12,
  },
  movieStats: {
    flexDirection: "row",
    gap: 16,
    marginTop: 4,
  },
  movieStat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  movieStatText: {
    fontSize: 12,
  },
  avgRatingBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    marginTop: 4,
  },
  avgRatingText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold" as const,
  },
  bottomSpacing: {
    height: 20,
  },
});

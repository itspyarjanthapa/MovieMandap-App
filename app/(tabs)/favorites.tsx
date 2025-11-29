import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { getMovieById, type Movie } from "@/mocks/movies";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Heart, Star } from "lucide-react-native";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 60) / 2;

export default function FavoritesScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { favoriteMovies, isFavorite, toggleFavorite } = useApp();

  const favorites = favoriteMovies
    .map((id) => getMovieById(id))
    .filter((movie): movie is Movie => movie !== undefined);

  const renderMovieCard = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.movieCard, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
      testID={`favorite-movie-${movie.id}`}
    >
      <Image source={{ uri: movie.poster }} style={styles.moviePoster} contentFit="cover" />
      <TouchableOpacity
        style={[styles.favoriteButton, { backgroundColor: theme.surface + "DD" }]}
        onPress={(e) => {
          e.stopPropagation();
          toggleFavorite(movie.id);
        }}
      >
        <Heart
          size={18}
          fill={isFavorite(movie.id) ? theme.primary : "transparent"}
          color={isFavorite(movie.id) ? theme.primary : theme.text}
        />
      </TouchableOpacity>
      <View style={styles.movieCardContent}>
        <View style={[styles.movieRating, { backgroundColor: theme.surface + "DD" }]}>
          <Star size={12} fill={theme.rating} color={theme.rating} />
          <Text style={[styles.movieRatingText, { color: theme.text }]}>
            {movie.rating.toFixed(1)}
          </Text>
        </View>
        <Text style={[styles.movieTitle, { color: theme.text }]} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={[styles.movieYear, { color: theme.textSecondary }]}>{movie.year}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {favorites.length === 0 ? (
        <View style={styles.emptyState}>
          <Heart size={64} color={theme.textTertiary} />
          <Text style={[styles.emptyTitle, { color: theme.text }]}>No Favorites Yet</Text>
          <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
            Start adding movies to your favorites by tapping the heart icon
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={styles.header}>
            <Text style={[styles.headerTitle, { color: theme.text }]}>My Favorites</Text>
            <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
              {favorites.length} {favorites.length === 1 ? "movie" : "movies"}
            </Text>
          </View>
          <View style={styles.grid}>
            {favorites.map(renderMovieCard)}
          </View>
          <View style={styles.bottomSpacing} />
        </ScrollView>
      )}
    </View>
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
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 20,
  },
  movieCard: {
    borderRadius: 12,
    overflow: "hidden",
  },
  moviePoster: {
    width: "100%",
    height: CARD_WIDTH * 1.5,
    borderRadius: 12,
  },
  favoriteButton: {
    position: "absolute" as const,
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  movieCardContent: {
    padding: 12,
    gap: 4,
  },
  movieRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  movieRatingText: {
    fontSize: 12,
    fontWeight: "bold" as const,
  },
  movieTitle: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  movieYear: {
    fontSize: 12,
  },
  emptyState: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    gap: 16,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: "bold" as const,
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
  },
  bottomSpacing: {
    height: 20,
  },
});

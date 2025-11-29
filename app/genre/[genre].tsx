import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { getMoviesByGenre, type Movie } from "@/mocks/movies";
import { Image } from "expo-image";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, Heart, Star } from "lucide-react-native";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 60) / 2;

export default function GenreScreen() {
  const { genre } = useLocalSearchParams<{ genre: string }>();
  const { theme } = useTheme();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useApp();

  const movies = getMoviesByGenre(genre!);

  const renderMovieCard = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.movieCard, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
      testID={`movie-${movie.id}`}
    >
      <View style={styles.posterContainer}>
        <Image source={{ uri: movie.poster }} style={styles.poster} contentFit="cover" />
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
      </View>
      <View style={styles.cardContent}>
        <View style={[styles.rating, { backgroundColor: theme.surface }]}>
          <Star size={12} fill={theme.rating} color={theme.rating} />
          <Text style={[styles.ratingText, { color: theme.text }]}>
            {movie.rating.toFixed(1)}
          </Text>
        </View>
        <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={[styles.year, { color: theme.textSecondary }]}>{movie.year}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.background }]}>
        <TouchableOpacity
          style={[styles.backButton, { backgroundColor: theme.surface }]}
          onPress={() => router.back()}
          testID="back-button"
        >
          <ArrowLeft size={24} color={theme.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{genre}</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Text style={[styles.resultCount, { color: theme.textSecondary }]}>
          {movies.length} {movies.length === 1 ? "movie" : "movies"} found
        </Text>
        <View style={styles.grid}>
          {movies.map(renderMovieCard)}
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
    paddingTop: 60,
    paddingBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold" as const,
  },
  scrollContent: {
    padding: 20,
  },
  resultCount: {
    fontSize: 14,
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 20,
  },
  movieCard: {
    marginBottom: 8,
  },
  posterContainer: {
    position: "relative" as const,
    borderRadius: 12,
    overflow: "hidden",
  },
  poster: {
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
  cardContent: {
    marginTop: 8,
    gap: 4,
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: "bold" as const,
  },
  title: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  year: {
    fontSize: 12,
  },
  bottomSpacing: {
    height: 20,
  },
});

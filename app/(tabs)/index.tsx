import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { GENRES, getLatestMovies, getSuggestedMovies, getTrendingMovies, type Movie } from "@/mocks/movies";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Heart, Play, Star } from "lucide-react-native";
import { Dimensions, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = width * 0.7;
const SMALL_CARD_WIDTH = width * 0.4;

export default function HomeScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useApp();

  const trendingMovies = getTrendingMovies();
  const latestMovies = getLatestMovies();
  const suggestedMovies = getSuggestedMovies();

  const renderHeroMovie = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.heroCard, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
      testID={`hero-movie-${movie.id}`}
    >
      <Image source={{ uri: movie.backdrop }} style={styles.heroImage} contentFit="cover" />
      <View style={[styles.heroOverlay, { backgroundColor: theme.overlay }]}>
        <View style={styles.heroContent}>
          <View style={styles.heroRating}>
            <Star size={16} fill={theme.rating} color={theme.rating} />
            <Text style={[styles.heroRatingText, { color: theme.rating }]}>
              {movie.rating.toFixed(1)}
            </Text>
          </View>
          <Text style={[styles.heroTitle, { color: "#FFFFFF" }]} numberOfLines={2}>
            {movie.title}
          </Text>
          <View style={styles.heroGenres}>
            {movie.genres.slice(0, 3).map((genre, index) => (
              <View key={index} style={[styles.heroGenreTag, { backgroundColor: theme.primary }]}>
                <Text style={styles.heroGenreText}>{genre}</Text>
              </View>
            ))}
          </View>
          <View style={styles.heroActions}>
            <TouchableOpacity
              style={[styles.playButton, { backgroundColor: theme.primary }]}
              onPress={() => router.push(`/movie/${movie.id}` as any)}
            >
              <Play size={20} fill="#FFFFFF" color="#FFFFFF" />
              <Text style={styles.playButtonText}>Watch Trailer</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.favoriteButton, { backgroundColor: theme.surface }]}
              onPress={(e) => {
                e.stopPropagation();
                toggleFavorite(movie.id);
              }}
            >
              <Heart
                size={20}
                fill={isFavorite(movie.id) ? theme.primary : "transparent"}
                color={isFavorite(movie.id) ? theme.primary : theme.text}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderMovieCard = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.movieCard, { width: SMALL_CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
      testID={`movie-${movie.id}`}
    >
      <Image source={{ uri: movie.poster }} style={styles.moviePoster} contentFit="cover" />
      <TouchableOpacity
        style={[styles.cardFavoriteButton, { backgroundColor: theme.surface + "DD" }]}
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

  const renderGenreCard = (genre: string) => (
    <TouchableOpacity
      key={genre}
      style={[styles.genreCard, { backgroundColor: theme.surface }]}
      onPress={() => router.push(`/genre/${genre}` as any)}
      activeOpacity={0.8}
      testID={`genre-${genre}`}
    >
      <Text style={[styles.genreCardText, { color: theme.text }]}>{genre}</Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>moviemandap</Text>
        <Text style={[styles.headerSubtitle, { color: theme.textSecondary }]}>
          Discover your next favorite movie
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Trending Now</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.heroScroll}
        >
          {trendingMovies.map(renderHeroMovie)}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Latest Releases</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.movieScroll}
        >
          {latestMovies.map(renderMovieCard)}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Suggested For You</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.movieScroll}
        >
          {suggestedMovies.map(renderMovieCard)}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: theme.text }]}>Browse by Genre</Text>
        <View style={styles.genreGrid}>
          {GENRES.map(renderGenreCard)}
        </View>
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
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold" as const,
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  heroScroll: {
    paddingHorizontal: 20,
    gap: 16,
  },
  heroCard: {
    height: 300,
    borderRadius: 16,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    position: "absolute" as const,
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  heroContent: {
    gap: 8,
  },
  heroRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  heroRatingText: {
    fontSize: 14,
    fontWeight: "bold" as const,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "bold" as const,
  },
  heroGenres: {
    flexDirection: "row",
    gap: 8,
    flexWrap: "wrap",
  },
  heroGenreTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  heroGenreText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600" as const,
  },
  heroActions: {
    flexDirection: "row",
    gap: 12,
    marginTop: 8,
  },
  playButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 44,
    borderRadius: 22,
  },
  playButtonText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "bold" as const,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  movieScroll: {
    paddingHorizontal: 20,
    gap: 12,
  },
  movieCard: {
    borderRadius: 12,
    overflow: "hidden",
  },
  moviePoster: {
    width: "100%",
    height: SMALL_CARD_WIDTH * 1.5,
    borderRadius: 12,
  },
  cardFavoriteButton: {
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
  genreGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 20,
    gap: 12,
  },
  genreCard: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  genreCardText: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  bottomSpacing: {
    height: 20,
  },
});

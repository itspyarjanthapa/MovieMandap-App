import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { MOVIES, type Movie } from "@/mocks/movies";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Heart, Search as SearchIcon, Star, X } from "lucide-react-native";
import { useState } from "react";
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 60) / 2;

export default function SearchScreen() {
  const { theme } = useTheme();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useApp();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMovies = searchQuery.trim()
    ? MOVIES.filter(
        (movie) =>
          movie.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          movie.genres.some((genre) => genre.toLowerCase().includes(searchQuery.toLowerCase())) ||
          movie.director.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  const renderMovieCard = (movie: Movie) => (
    <TouchableOpacity
      key={movie.id}
      style={[styles.movieCard, { width: CARD_WIDTH }]}
      onPress={() => router.push(`/movie/${movie.id}` as any)}
      activeOpacity={0.9}
      testID={`search-movie-${movie.id}`}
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
      <View style={styles.searchContainer}>
        <View style={[styles.searchBar, { backgroundColor: theme.surface }]}>
          <SearchIcon size={20} color={theme.textSecondary} />
          <TextInput
            style={[styles.searchInput, { color: theme.text }]}
            placeholder="Search movies, genres, directors..."
            placeholderTextColor={theme.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            testID="search-input"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")} testID="clear-search">
              <X size={20} color={theme.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {searchQuery.trim() === "" ? (
          <View style={styles.emptyState}>
            <SearchIcon size={64} color={theme.textTertiary} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>Search Movies</Text>
            <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
              Find your favorite movies by title, genre, or director
            </Text>
          </View>
        ) : filteredMovies.length === 0 ? (
          <View style={styles.emptyState}>
            <SearchIcon size={64} color={theme.textTertiary} />
            <Text style={[styles.emptyTitle, { color: theme.text }]}>No Results</Text>
            <Text style={[styles.emptyDescription, { color: theme.textSecondary }]}>
              Try searching with different keywords
            </Text>
          </View>
        ) : (
          <>
            <View style={styles.resultsHeader}>
              <Text style={[styles.resultsTitle, { color: theme.text }]}>
                {filteredMovies.length} {filteredMovies.length === 1 ? "result" : "results"} found
              </Text>
            </View>
            <View style={styles.grid}>
              {filteredMovies.map(renderMovieCard)}
            </View>
            <View style={styles.bottomSpacing} />
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    height: 52,
    borderRadius: 26,
    paddingHorizontal: 20,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  resultsHeader: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: "600" as const,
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
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 40,
    paddingTop: 100,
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

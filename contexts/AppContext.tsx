import type { Review } from "@/mocks/reviews";
import { CURRENT_USER } from "@/mocks/users";
import createContextHook from "@nkzw/create-context-hook";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useMemo, useState } from "react";

interface AppState {
  favorites: string[];
  follows: string[];
  likedReviews: string[];
  likedReplies: string[];
  myReviews: Review[];
  hasCompletedOnboarding: boolean;
  isAuthenticated: boolean;
}

const INITIAL_STATE: AppState = {
  favorites: [],
  follows: [],
  likedReviews: [],
  likedReplies: [],
  myReviews: [],
  hasCompletedOnboarding: false,
  isAuthenticated: false,
};

export const [AppProvider, useApp] = createContextHook(() => {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadAppState();
  }, []);

  const loadAppState = async () => {
    try {
      const stored = await AsyncStorage.getItem("app_state");
      if (stored) {
        const parsed = JSON.parse(stored);
        setState({
          ...parsed,
          myReviews: parsed.myReviews || [],
        });
      }
    } catch (error) {
      console.error("Failed to load app state:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveAppState = async (newState: AppState) => {
    try {
      await AsyncStorage.setItem("app_state", JSON.stringify(newState));
    } catch (error) {
      console.error("Failed to save app state:", error);
    }
  };

  const updateState = (updates: Partial<AppState>) => {
    const newState = { ...state, ...updates };
    setState(newState);
    saveAppState(newState);
  };

  const toggleFavorite = (movieId: string) => {
    const favorites = state.favorites.includes(movieId)
      ? state.favorites.filter((id) => id !== movieId)
      : [...state.favorites, movieId];
    updateState({ favorites });
  };

  const toggleFollow = (userId: string) => {
    const follows = state.follows.includes(userId)
      ? state.follows.filter((id) => id !== userId)
      : [...state.follows, userId];
    updateState({ follows });
  };

  const toggleLikeReview = (reviewId: string) => {
    const likedReviews = state.likedReviews.includes(reviewId)
      ? state.likedReviews.filter((id) => id !== reviewId)
      : [...state.likedReviews, reviewId];
    updateState({ likedReviews });
  };

  const toggleLikeReply = (replyId: string) => {
    const likedReplies = state.likedReplies.includes(replyId)
      ? state.likedReplies.filter((id) => id !== replyId)
      : [...state.likedReplies, replyId];
    updateState({ likedReplies });
  };

  const addReview = (review: Review) => {
    updateState({ myReviews: [review, ...state.myReviews] });
  };

  const completeOnboarding = () => {
    updateState({ hasCompletedOnboarding: true, isAuthenticated: true });
  };

  const logout = () => {
    updateState({
      ...INITIAL_STATE,
      hasCompletedOnboarding: true,
    });
  };

  const isFavorite = (movieId: string) => state.favorites.includes(movieId);
  const isFollowing = (userId: string) => state.follows.includes(userId);
  const isReviewLiked = (reviewId: string) => state.likedReviews.includes(reviewId);
  const isReplyLiked = (replyId: string) => state.likedReplies.includes(replyId);

  const favoriteMovies = useMemo(() => state.favorites, [state.favorites]);

  return {
    ...state,
    currentUser: CURRENT_USER,
    isLoading,
    toggleFavorite,
    toggleFollow,
    toggleLikeReview,
    toggleLikeReply,
    addReview,
    completeOnboarding,
    logout,
    isFavorite,
    isFollowing,
    isReviewLiked,
    isReplyLiked,
    favoriteMovies,
  };
});

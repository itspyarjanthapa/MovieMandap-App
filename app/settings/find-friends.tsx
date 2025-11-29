import { useApp } from "@/contexts/AppContext";
import { useTheme } from "@/contexts/ThemeContext";
import { ALL_USERS } from "@/mocks/users";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronLeft, Search, UserCheck, UserPlus } from "lucide-react-native";
import { useMemo, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function FindFriendsScreen() {
  const { theme } = useTheme();
  const { currentUser, toggleFollow, isFollowing } = useApp();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredUsers = useMemo(() => {
    const otherUsers = ALL_USERS.filter((user) => user.id !== currentUser.id);
    
    if (!searchQuery.trim()) {
      return otherUsers;
    }

    const query = searchQuery.toLowerCase();
    return otherUsers.filter((user) => 
      user.name.toLowerCase().includes(query) || 
      user.username.toLowerCase().includes(query)
    );
  }, [searchQuery, currentUser.id]);

  const renderUser = ({ item }: { item: typeof ALL_USERS[0] }) => {
    const following = isFollowing(item.id);

    return (
      <View style={[styles.userItem, { backgroundColor: theme.surface }]}>
        <Image 
          source={{ uri: item.avatar }} 
          style={styles.avatar} 
          contentFit="cover" 
        />
        <View style={styles.userInfo}>
          <Text style={[styles.userName, { color: theme.text }]} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={[styles.userUsername, { color: theme.textSecondary }]} numberOfLines={1}>
            {item.username}
          </Text>
        </View>
        <TouchableOpacity
          style={[
            styles.followButton,
            { 
              backgroundColor: following ? theme.surface : theme.primary,
              borderWidth: following ? 1 : 0,
              borderColor: following ? theme.primary : "transparent",
            }
          ]}
          onPress={() => toggleFollow(item.id)}
          activeOpacity={0.7}
        >
          {following ? (
            <>
              <UserCheck size={16} color={theme.primary} />
              <Text style={[styles.followButtonText, { color: theme.primary }]}>
                Following
              </Text>
            </>
          ) : (
            <>
              <UserPlus size={16} color="#FFFFFF" />
              <Text style={[styles.followButtonText, { color: "#FFFFFF" }]}>
                Follow
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    );
  };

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
          <Text style={[styles.headerTitle, { color: theme.text }]}>Find Friends</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.searchContainer}>
          <View style={[styles.searchBar, { backgroundColor: theme.surface }]}>
            <Search size={20} color={theme.textSecondary} />
            <TextInput
              style={[styles.searchInput, { color: theme.text }]}
              placeholder="Search users..."
              placeholderTextColor={theme.textSecondary}
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCapitalize="none"
            />
          </View>
        </View>
      </SafeAreaView>

      <FlatList
        data={filteredUsers}
        renderItem={renderUser}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No users found
            </Text>
          </View>
        }
      />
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
  searchContainer: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    gap: 12,
    paddingBottom: 40,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 16,
    gap: 12,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: "#FF6B35",
  },
  userInfo: {
    flex: 1,
    gap: 4,
  },
  userName: {
    fontSize: 16,
    fontWeight: "600" as const,
  },
  userUsername: {
    fontSize: 14,
  },
  followButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  followButtonText: {
    fontSize: 14,
    fontWeight: "600" as const,
  },
  emptyContainer: {
    paddingTop: 60,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
  },
});

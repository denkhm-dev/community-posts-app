import { PostItem } from "@/components/post-item";
import { FLAG_REASONS } from "@/constants/flagReasons";
import { MOCK_POSTS, type CommunityPost } from "@/constants/mockPosts";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { flagPost, FlagReason } from "@/services/flaggingService";
import React, { useState } from "react";
import { Alert, FlatList, StyleSheet, Text, View } from "react-native";

export default function CommunityScreen() {
  const colorScheme = useColorScheme();
  const [flaggingPostId, setFlaggingPostId] = useState<string | null>(null);
  const [flaggedPosts, setFlaggedPosts] = useState<Set<string>>(new Set());
  const [posts] = useState<CommunityPost[]>(MOCK_POSTS);

  const handleFlagPress = (postId: string) => {
    Alert.alert(
      "Flag Post",
      "Why are you flagging this post?",
      [
        ...FLAG_REASONS.map((reason) => ({
          text: reason,
          onPress: () => handleFlagReasonSelected(postId, reason),
        })),
        {
          text: "Cancel",
          style: "cancel",
        },
      ],
      { cancelable: true }
    );
  };

  const handleFlagReasonSelected = async (
    postId: string,
    reason: FlagReason
  ) => {
    setFlaggingPostId(postId);
    try {
      const result = await flagPost(postId, reason);
      if (result.success) {
        setFlaggedPosts((prev) => new Set(prev).add(postId));
      }
      Alert.alert(result.success ? "Success" : "Error", result.message, [
        { text: "OK" },
      ]);
    } catch {
      Alert.alert("Error", "An unexpected error occurred. Please try again.");
    } finally {
      setFlaggingPostId(null);
    }
  };

  const renderPost = ({ item }: { item: CommunityPost }) => {
    const isFlagging = flaggingPostId === item.id;
    const isFlagged = flaggedPosts.has(item.id);

    return (
      <PostItem
        post={item}
        isFlagging={isFlagging}
        isFlagged={isFlagged}
        onFlagPress={handleFlagPress}
      />
    );
  };

  const borderColor = colorScheme === "dark" ? "#333" : "#e0e0e0";

  const colors = Colors[colorScheme ?? "light"];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { borderBottomColor: borderColor }]}>
        <Text style={[styles.title, { color: colors.text }]}>
          Community Posts
        </Text>
      </View>
      <FlatList
        data={posts}
        renderItem={renderPost}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
  },
  listContent: {
    padding: 16,
  },
});

import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { flagPost, FlagReason } from "@/services/flaggingService";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CommunityPost {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

const MOCK_POSTS: CommunityPost[] = [
  {
    id: "post_1",
    author: "John Doe",
    content:
      "Just finished reading an amazing book about React Native! Highly recommend it to everyone.",
    timestamp: "2 hours ago",
  },
  {
    id: "post_2",
    author: "Jane Smith",
    content:
      "Looking for recommendations for the best coffee shops in the area. Any suggestions?",
    timestamp: "5 hours ago",
  },
  {
    id: "post_3",
    author: "Mike Johnson",
    content:
      "Check out this amazing deal! Click here now! Limited time offer!!!",
    timestamp: "1 day ago",
  },
  {
    id: "post_4",
    author: "Sarah Williams",
    content:
      "Sharing some thoughts on mobile app development best practices. What do you think?",
    timestamp: "2 days ago",
  },
  {
    id: "post_5",
    author: "Alex Brown",
    content: "This is inappropriate content that should be flagged.",
    timestamp: "3 days ago",
  },
];

const FLAG_REASONS: FlagReason[] = [
  "Spam",
  "Inappropriate",
  "Harassment",
  "False Information",
];

export default function CommunityScreen() {
  const colorScheme = useColorScheme();
  const [flaggingPostId, setFlaggingPostId] = useState<string | null>(null);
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
    const postBorderColor = colorScheme === "dark" ? "#333" : "#e0e0e0";

    return (
      <View
        style={[
          styles.postContainer,
          { borderColor: postBorderColor, backgroundColor: colors.background },
        ]}
      >
        <View style={styles.postHeader}>
          <Text style={[styles.author, { color: colors.text }]}>
            {item.author}
          </Text>
          <Text style={[styles.timestamp, { color: colors.text }]}>
            {item.timestamp}
          </Text>
        </View>
        <Text style={[styles.content, { color: colors.text }]}>
          {item.content}
        </Text>
        <View style={styles.postFooter}>
          <TouchableOpacity
            style={[
              styles.flagButton,
              { borderColor: colors.tint },
              isFlagging && styles.flagButtonDisabled,
            ]}
            onPress={() => handleFlagPress(item.id)}
            disabled={isFlagging}
          >
            {isFlagging ? (
              <ActivityIndicator size="small" color={colors.tint} />
            ) : (
              <>
                <IconSymbol name="flag.fill" size={16} color={colors.tint} />
                <Text style={[styles.flagButtonText, { color: colors.tint }]}>
                  Flag
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      </View>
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
  postContainer: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  postHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  author: {
    fontSize: 16,
    fontWeight: "600",
  },
  timestamp: {
    fontSize: 12,
    opacity: 0.6,
  },
  content: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  postFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  flagButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  flagButtonDisabled: {
    opacity: 0.5,
  },
  flagButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
});

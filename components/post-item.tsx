import { IconSymbol } from "@/components/ui/icon-symbol";
import { type CommunityPost } from "@/constants/mockPosts";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface PostItemProps {
  post: CommunityPost;
  isFlagging: boolean;
  isFlagged: boolean;
  onFlagPress: (postId: string) => void;
}

export function PostItem({
  post,
  isFlagging,
  isFlagged,
  onFlagPress,
}: PostItemProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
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
          {post.author}
        </Text>
        <Text style={[styles.timestamp, { color: colors.text }]}>
          {post.timestamp}
        </Text>
      </View>
      <Text style={[styles.content, { color: colors.text }]}>
        {post.content}
      </Text>
      <View style={styles.postFooter}>
        <TouchableOpacity
          style={[
            styles.flagButton,
            { borderColor: colors.tint },
            (isFlagging || isFlagged) && styles.flagButtonDisabled,
          ]}
          onPress={() => onFlagPress(post.id)}
          disabled={isFlagging || isFlagged}
        >
          {isFlagging ? (
            <ActivityIndicator size="small" color={colors.tint} />
          ) : isFlagged ? (
            <>
              <IconSymbol
                name="checkmark.circle.fill"
                size={16}
                color={colors.tint}
              />
              <Text style={[styles.flagButtonText, { color: colors.tint }]}>
                Flagged
              </Text>
            </>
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
}

const styles = StyleSheet.create({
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

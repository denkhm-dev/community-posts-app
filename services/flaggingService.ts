import AsyncStorage from "@react-native-async-storage/async-storage";

export type FlagReason =
  | "Spam"
  | "Inappropriate"
  | "Harassment"
  | "False Information";

const API_BASE_URL = "http://localhost:3000";

const USER_ID_KEY = "user_id";

function generateUserId(): string {
  return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

async function getUserId(): Promise<string> {
  try {
    let userId = await AsyncStorage.getItem(USER_ID_KEY);
    if (!userId) {
      userId = generateUserId();
      await AsyncStorage.setItem(USER_ID_KEY, userId);
    }
    return userId;
  } catch {
    return generateUserId();
  }
}

export async function flagPost(
  postId: string,
  reason: FlagReason
): Promise<{ success: boolean; message: string }> {
  try {
    const userId = await getUserId();

    const response = await fetch(`${API_BASE_URL}/api/flags`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        postId,
        reason,
        userId,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        message: data.message || "Failed to flag post. Please try again.",
      };
    }

    return {
      success: data.success,
      message: data.message,
    };
  } catch (error) {
    console.error("Error flagging post:", error);
    return {
      success: false,
      message: "Network error. Please check your connection and try again.",
    };
  }
}

export async function getPostFlagCount(postId: string): Promise<number> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/flags/count/${postId}`);
    const data = await response.json();
    return data.count || 0;
  } catch (error) {
    console.error("Error getting flag count:", error);
    return 0;
  }
}

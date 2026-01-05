export interface CommunityPost {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

export const MOCK_POSTS: CommunityPost[] = [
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

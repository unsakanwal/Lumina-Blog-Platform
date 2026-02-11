
export interface User {
  id: string;
  username: string;
  name: string;
  bio: string;
  avatar: string;
  email: string;
  joinedAt: string;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  createdAt: string;
  likes: number;
  replies: Comment[];
  parentId?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  category: string;
  tags: string[];
  coverImage: string;
  createdAt: string;
  updatedAt: string;
  likes: number;
  views: number;
  status: 'draft' | 'published';
}

export interface AppState {
  currentUser: User | null;
  posts: BlogPost[];
  categories: string[];
  theme: 'light' | 'dark';
}


import { BlogPost, Comment, User } from '../types';
import { INITIAL_POSTS, INITIAL_USER } from '../constants';

const POSTS_KEY = 'lumina_posts';
const COMMENTS_KEY = 'lumina_comments';
const USER_KEY = 'lumina_user';

export const storageService = {
  getPosts: (): BlogPost[] => {
    const data = localStorage.getItem(POSTS_KEY);
    return data ? JSON.parse(data) : INITIAL_POSTS;
  },

  savePost: (post: BlogPost): void => {
    const posts = storageService.getPosts();
    const index = posts.findIndex(p => p.id === post.id);
    if (index > -1) {
      posts[index] = post;
    } else {
      posts.unshift(post);
    }
    localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
  },

  getPostBySlug: (slug: string): BlogPost | undefined => {
    return storageService.getPosts().find(p => p.slug === slug);
  },

  getComments: (postId: string): Comment[] => {
    const data = localStorage.getItem(`${COMMENTS_KEY}_${postId}`);
    return data ? JSON.parse(data) : [];
  },

  saveComment: (postId: string, comment: Comment): void => {
    const comments = storageService.getComments(postId);
    comments.unshift(comment);
    localStorage.setItem(`${COMMENTS_KEY}_${postId}`, JSON.stringify(comments));
  },

  getCurrentUser: (): User => {
    const data = localStorage.getItem(USER_KEY);
    return data ? JSON.parse(data) : INITIAL_USER;
  },

  updateCurrentUser: (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

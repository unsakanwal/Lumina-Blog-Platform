
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Heart, Share2, MessageCircle, ArrowLeft, Bookmark, Twitter, Facebook, Linkedin } from 'lucide-react';
import { BlogPost, Comment, User } from '../types';
import { storageService } from '../services/storageService';
import CommentSection from '../components/CommentSection';
import { format } from 'date-fns';

interface PostDetailProps {
  currentUser: User;
}

const PostDetail: React.FC<PostDetailProps> = ({ currentUser }) => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLiked, setIsLiked] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (slug) {
      const foundPost = storageService.getPostBySlug(slug);
      if (foundPost) {
        setPost(foundPost);
        setComments(storageService.getComments(foundPost.id));
      }
    }

    const handleScroll = () => {
      const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (winScroll / height) * 100;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const handleAddComment = (content: string, parentId?: string) => {
    if (!post) return;

    const newComment: Comment = {
      id: `comment_${Date.now()}`,
      postId: post.id,
      userId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      replies: [],
      parentId,
    };

    if (parentId) {
      const updatedComments = comments.map(c => {
        if (c.id === parentId) {
          return { ...c, replies: [newComment, ...c.replies] };
        }
        return c;
      });
      setComments(updatedComments);
    } else {
      setComments([newComment, ...comments]);
    }
    
    storageService.saveComment(post.id, newComment);
  };

  if (!post) {
    return <div className="min-h-screen flex items-center justify-center dark:text-white">Loading post...</div>;
  }

  return (
    <div className="relative">
      {/* Progress Bar */}
      <div 
        className="fixed top-16 left-0 h-1 bg-indigo-600 z-50 transition-all duration-100" 
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link 
          to="/" 
          className="inline-flex items-center text-gray-500 hover:text-indigo-600 mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Feed
        </Link>

        {/* Hero */}
        <header className="mb-12">
          <div className="flex items-center space-x-2 text-indigo-600 font-bold text-sm uppercase tracking-widest mb-4">
            <span>{post.category}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white mb-8 leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center justify-between py-6 border-y border-gray-100 dark:border-gray-800">
            <div className="flex items-center space-x-4">
              <img src={post.authorAvatar} className="w-14 h-14 rounded-full border border-gray-100 dark:border-gray-700" />
              <div>
                <p className="font-bold text-lg dark:text-white">{post.authorName}</p>
                <div className="flex items-center text-sm text-gray-500 space-x-2">
                  <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
                  <span>•</span>
                  <span>10 min read</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><Twitter className="w-5 h-5" /></button>
              <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><Linkedin className="w-5 h-5" /></button>
              <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><Facebook className="w-5 h-5" /></button>
            </div>
          </div>
        </header>

        <img 
          src={post.coverImage} 
          alt={post.title} 
          className="w-full h-auto rounded-3xl mb-12 shadow-2xl"
        />

        {/* Floating Actions Sidebar (Desktop) */}
        <div className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center space-y-6">
          <button 
            onClick={() => setIsLiked(!isLiked)}
            className={`p-3 rounded-full border transition-all ${
              isLiked ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-white dark:bg-gray-800 border-gray-100 dark:border-gray-700 text-gray-400 hover:text-rose-500'
            }`}
          >
            <Heart className={`w-6 h-6 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <button className="p-3 bg-white dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700 text-gray-400 hover:text-indigo-600 transition-all">
            <MessageCircle className="w-6 h-6" />
          </button>
          <button className="p-3 bg-white dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700 text-gray-400 hover:text-indigo-600 transition-all">
            <Bookmark className="w-6 h-6" />
          </button>
          <button className="p-3 bg-white dark:bg-gray-800 rounded-full border border-gray-100 dark:border-gray-700 text-gray-400 hover:text-indigo-600 transition-all">
            <Share2 className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <article className="prose dark:prose-invert max-w-none mb-20 markdown-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </article>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-16">
          {post.tags.map(tag => (
            <span key={tag} className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 rounded-full text-sm">
              #{tag}
            </span>
          ))}
        </div>

        {/* Comment Section */}
        <CommentSection 
          postId={post.id} 
          comments={comments} 
          currentUser={currentUser}
          onAddComment={handleAddComment}
        />
      </div>
    </div>
  );
};

export default PostDetail;

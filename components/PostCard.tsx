
import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Heart, Clock, ArrowRight } from 'lucide-react';
import { BlogPost } from '../types';
import { formatDistance } from 'date-fns';

interface PostCardProps {
  post: BlogPost;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  return (
    <article className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 flex flex-col h-full">
      <Link to={`/blog/${post.slug}`} className="relative h-48 sm:h-56 overflow-hidden block">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-indigo-600 dark:text-indigo-400 text-xs font-bold rounded-full uppercase tracking-wider">
            {post.category}
          </span>
        </div>
      </Link>

      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <div className="flex items-center space-x-3 mb-4">
          <img src={post.authorAvatar} alt={post.authorName} className="w-8 h-8 rounded-full" />
          <div className="text-xs">
            <p className="font-semibold dark:text-gray-200">{post.authorName}</p>
            <p className="text-gray-500">{formatDistance(new Date(post.createdAt), new Date(), { addSuffix: true })}</p>
          </div>
        </div>

        <Link to={`/blog/${post.slug}`} className="block group-hover:text-indigo-600 transition-colors">
          <h2 className="text-xl font-bold mb-3 line-clamp-2 leading-tight dark:text-white">
            {post.title}
          </h2>
        </Link>
        
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-3 flex-grow">
          {post.excerpt}
        </p>

        <div className="pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between mt-auto">
          <div className="flex items-center space-x-4 text-gray-500 dark:text-gray-400 text-xs">
            <span className="flex items-center space-x-1">
              <Heart className="w-4 h-4 text-rose-500" />
              <span>{post.likes}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Eye className="w-4 h-4" />
              <span>{post.views}</span>
            </span>
          </div>
          <Link
            to={`/blog/${post.slug}`}
            className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold flex items-center group-hover:translate-x-1 transition-transform"
          >
            Read More <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PostCard;

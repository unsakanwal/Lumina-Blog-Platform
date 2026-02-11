import React, { useState } from 'react';
import { ThumbsUp, MessageSquare, Send } from 'lucide-react';
import { Comment, User } from '../types';
import { formatDistance } from 'date-fns';

interface CommentSectionProps {
  postId: string;
  comments: Comment[];
  currentUser: User;
  onAddComment: (content: string, parentId?: string) => void;
}

const CommentSection: React.FC<CommentSectionProps> = ({ postId, comments, currentUser, onAddComment }) => {
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent, parentId?: string) => {
    e.preventDefault();
    const content = parentId ? (document.getElementById(`reply-${parentId}`) as HTMLInputElement)?.value : newComment;
    if (!content?.trim()) return;

    onAddComment(content, parentId);
    if (parentId) {
      setReplyingTo(null);
    } else {
      setNewComment('');
    }
  };

  const CommentItem = ({ comment, isReply = false }: { comment: Comment; isReply?: boolean }) => (
    <div className={`mb-6 ${isReply ? 'ml-10 border-l-2 border-gray-100 dark:border-gray-800 pl-4' : ''}`}>
      <div className="flex items-start space-x-3">
        <img src={comment.authorAvatar} alt={comment.authorName} className="w-8 h-8 rounded-full" />
        <div className="flex-1">
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-2xl">
            <div className="flex items-center justify-between mb-1">
              <span className="font-bold text-sm dark:text-white">{comment.authorName}</span>
              <span className="text-xs text-gray-500">{formatDistance(new Date(comment.createdAt), new Date(), { addSuffix: true })}</span>
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">{comment.content}</p>
          </div>
          <div className="flex items-center space-x-4 mt-2 ml-2">
            <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-indigo-600">
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{comment.likes || 0}</span>
            </button>
            <button
              onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
              className="flex items-center space-x-1 text-xs text-gray-500 hover:text-indigo-600"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Reply</span>
            </button>
          </div>

          {replyingTo === comment.id && (
            <div className="mt-4 flex items-center space-x-2">
              <input
                id={`reply-${comment.id}`}
                className="flex-1 px-4 py-2 text-sm border dark:border-gray-700 bg-white dark:bg-gray-800 rounded-full focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="Write a reply..."
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit(e, comment.id)}
              />
              <button
                onClick={(e) => handleSubmit(e, comment.id)}
                className="p-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          )}

          {comment.replies && comment.replies.length > 0 && (
            <div className="mt-4">
              {comment.replies.map(reply => (
                <CommentItem key={reply.id} comment={reply} isReply />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-800">
      <h3 className="text-2xl font-bold mb-8 dark:text-white">Comments ({comments.length})</h3>

      <div className="flex items-start space-x-4 mb-10">
        <img src={currentUser.avatar} alt={currentUser.name} className="w-10 h-10 rounded-full" />
        <div className="flex-1 relative">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Share your thoughts..."
            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-gray-100 min-h-[100px] resize-none"
          />
          <button
            onClick={(e) => handleSubmit(e)}
            disabled={!newComment.trim()}
            className="absolute bottom-3 right-3 px-4 py-1.5 bg-indigo-600 text-white text-sm font-semibold rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            Post Comment
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {comments.filter(c => !c.parentId).map(comment => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default CommentSection;

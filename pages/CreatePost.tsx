
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MarkdownEditor from '../components/MarkdownEditor';
import { storageService } from '../services/storageService';
import { BlogPost, User } from '../types';
import { CATEGORIES } from '../constants';
import { Save, Send, Image as ImageIcon, X } from 'lucide-react';

interface CreatePostProps {
  currentUser: User;
  onPostCreated: (post: BlogPost) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ currentUser, onPostCreated }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [coverImage, setCoverImage] = useState('https://picsum.photos/seed/blog/1200/600');
  const navigate = useNavigate();

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      if (!tags.includes(tagInput.trim())) {
        setTags([...tags, tagInput.trim()]);
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (status: 'draft' | 'published') => {
    if (!title || !content) {
      alert('Please provide at least a title and content.');
      return;
    }

    const newPost: BlogPost = {
      id: `post_${Date.now()}`,
      title,
      slug: title.toLowerCase().replace(/[^\w ]+/g, '').replace(/ +/g, '-'),
      content,
      excerpt: excerpt || content.substring(0, 150).replace(/[#*`]/g, '') + '...',
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatar: currentUser.avatar,
      category,
      tags,
      coverImage,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      likes: 0,
      views: 0,
      status
    };

    storageService.savePost(newPost);
    onPostCreated(newPost);
    navigate(`/blog/${newPost.slug}`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 space-y-4 md:space-y-0">
        <h1 className="text-4xl font-extrabold dark:text-white">Create New Post</h1>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => handleSubmit('draft')}
            className="flex items-center space-x-2 px-6 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm"
          >
            <Save className="w-5 h-5" />
            <span>Save Draft</span>
          </button>
          <button 
            onClick={() => handleSubmit('published')}
            className="flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
          >
            <Send className="w-5 h-5" />
            <span>Publish Post</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Editor Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Post Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Give your masterpiece a title..."
              className="w-full text-4xl font-extrabold bg-transparent border-none focus:ring-0 placeholder:text-gray-300 dark:text-white dark:placeholder:text-gray-700"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-500 uppercase tracking-widest">Content Editor</label>
            <MarkdownEditor initialValue={content} onChange={setContent} />
          </div>
        </div>

        {/* Sidebar Settings */}
        <div className="space-y-8">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-100 dark:border-gray-700 space-y-6">
            <h3 className="font-bold text-lg dark:text-white border-b pb-4 dark:border-gray-700">Post Settings</h3>
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Cover Image</label>
              <div className="relative group cursor-pointer h-40 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
                <img src={coverImage} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                <button 
                  onClick={() => setCoverImage(`https://picsum.photos/seed/${Math.random()}/1200/600`)}
                  className="absolute inset-0 flex flex-col items-center justify-center text-gray-700 dark:text-gray-300 font-medium group-hover:text-white"
                >
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span>Change Image</span>
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-gray-100"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Short Excerpt</label>
              <textarea
                value={excerpt}
                onChange={(e) => setExcerpt(e.target.value)}
                rows={3}
                placeholder="A brief summary for cards..."
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-gray-100 resize-none text-sm"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase">Tags (Enter to add)</label>
              <div className="flex flex-wrap gap-2 mb-3">
                {tags.map(tag => (
                  <span key={tag} className="flex items-center bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md text-xs font-bold">
                    {tag}
                    <button onClick={() => removeTag(tag)} className="ml-1 text-indigo-400 hover:text-indigo-600"><X className="w-3 h-3" /></button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
                placeholder="React, Tech..."
                className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none dark:text-gray-100"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;

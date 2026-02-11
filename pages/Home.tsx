
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { BlogPost } from '../types';
import { CATEGORIES } from '../constants';
import { TrendingUp, Hash, ArrowRight } from 'lucide-react';

interface HomeProps {
  posts: BlogPost[];
}

const Home: React.FC<HomeProps> = ({ posts }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search')?.toLowerCase() || '';

  const filteredPosts = posts.filter(post => {
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery) || 
      post.excerpt.toLowerCase().includes(searchQuery) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery));
    return matchesCategory && matchesSearch;
  });

  const featuredPost = posts[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Featured Post (only on page 1 / 'All' category) */}
      {!searchQuery && activeCategory === 'All' && featuredPost && (
        <section className="mb-16">
          <div className="relative rounded-3xl overflow-hidden bg-gray-900 min-h-[400px] group cursor-pointer shadow-2xl">
            <img
              src={featuredPost.coverImage}
              alt={featuredPost.title}
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-8 sm:p-12 max-w-2xl">
              <span className="px-3 py-1 bg-indigo-600 text-white text-xs font-bold rounded-full uppercase tracking-wider mb-4 inline-block">
                Featured Post
              </span>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6 leading-tight">
                {featuredPost.title}
              </h1>
              <p className="text-gray-200 text-lg mb-8 line-clamp-2">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center space-x-4">
                <img src={featuredPost.authorAvatar} className="w-12 h-12 rounded-full border-2 border-white" />
                <div className="text-white">
                  <p className="font-bold">{featuredPost.authorName}</p>
                  <p className="text-sm opacity-75">5 min read</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-8">
          <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2 scrollbar-hide">
            <div className="flex space-x-2">
              {['All', ...CATEGORIES].map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeCategory === cat
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {searchQuery && (
            <div className="mb-8">
              <h2 className="text-xl dark:text-white">
                Showing results for "<span className="font-bold">{searchQuery}</span>"
              </h2>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {filteredPosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20 bg-white dark:bg-gray-800 rounded-3xl">
              <div className="max-w-xs mx-auto">
                <Hash className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold dark:text-white mb-2">No posts found</h3>
                <p className="text-gray-500">We couldn't find any posts matching your criteria.</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-10">
          {/* Trending Topics */}
          <section className="bg-white dark:bg-gray-800 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold flex items-center space-x-2 mb-6 dark:text-white">
              <TrendingUp className="w-5 h-5 text-indigo-600" />
              <span>Trending Topics</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {['Design', 'AI', 'SaaS', 'React', 'Startup', 'UX', 'Cloud'].map(tag => (
                <button
                  key={tag}
                  className="px-3 py-1.5 bg-gray-50 dark:bg-gray-900 text-gray-600 dark:text-gray-400 text-xs font-semibold rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-colors"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </section>

          {/* Newsletter */}
          <section className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200 dark:shadow-none">
            <h3 className="text-xl font-bold mb-4">Lumina Newsletter</h3>
            <p className="text-indigo-100 text-sm mb-6 leading-relaxed">
              Get the latest insights on design and tech delivered straight to your inbox every week.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 focus:bg-white focus:text-gray-900 outline-none placeholder:text-indigo-200 transition-all"
              />
              <button className="w-full py-2.5 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">
                Subscribe
              </button>
            </form>
          </section>

          {/* Suggested Creators */}
          <section>
            <h3 className="text-lg font-bold mb-6 dark:text-white">Top Writers</h3>
            <div className="space-y-4">
              {[
                { name: 'Sarah Chen', bio: 'AI researcher @ TechFlow', avatar: 'https://picsum.photos/seed/sarah/100/100' },
                { name: 'Marcus Miller', bio: 'Founding Engineer @ Scale', avatar: 'https://picsum.photos/seed/marcus/100/100' },
                { name: 'Elena Rodriguez', bio: 'Senior UX Designer', avatar: 'https://picsum.photos/seed/elena/100/100' },
              ].map(creator => (
                <div key={creator.name} className="flex items-center space-x-4 p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors group cursor-pointer">
                  <img src={creator.avatar} className="w-12 h-12 rounded-full" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm truncate dark:text-gray-200">{creator.name}</p>
                    <p className="text-xs text-gray-500 truncate">{creator.bio}</p>
                  </div>
                  <button className="text-indigo-600 text-xs font-bold px-3 py-1 rounded-full border border-indigo-100 hover:bg-indigo-600 hover:text-white transition-all">
                    Follow
                  </button>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Home;

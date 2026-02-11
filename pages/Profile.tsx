
import React from 'react';
import { User, BlogPost } from '../types';
import PostCard from '../components/PostCard';
import { Calendar, Mail, Settings, Grid, Heart, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';

interface ProfileProps {
  user: User;
  userPosts: BlogPost[];
}

const Profile: React.FC<ProfileProps> = ({ user, userPosts }) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 mb-12">
        {/* Cover Image Placeholder */}
        <div className="h-48 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
        
        <div className="px-8 pb-10">
          <div className="relative -mt-16 flex flex-col md:flex-row md:items-end justify-between space-y-6 md:space-y-0">
            <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6 text-center md:text-left">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-32 h-32 rounded-3xl border-4 border-white dark:border-gray-800 shadow-xl"
              />
              <div className="pb-2">
                <h1 className="text-3xl font-extrabold dark:text-white mb-1">{user.name}</h1>
                <p className="text-gray-500 font-medium">@{user.username}</p>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button className="flex items-center space-x-2 px-6 py-2.5 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                <Settings className="w-5 h-5" />
                <span>Edit Profile</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-12">
            <div className="md:col-span-4 space-y-8">
              <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">About</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  {user.bio}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center text-gray-500 space-x-3">
                  <Mail className="w-5 h-5" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center text-gray-500 space-x-3">
                  <Calendar className="w-5 h-5" />
                  <span>Joined {format(new Date(user.joinedAt), 'MMMM yyyy')}</span>
                </div>
              </div>

              <div className="flex items-center justify-around p-6 bg-gray-50 dark:bg-gray-900 rounded-3xl text-center">
                <div>
                  <p className="text-2xl font-bold dark:text-white">{userPosts.length}</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Posts</p>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:border-gray-800" />
                <div>
                  <p className="text-2xl font-bold dark:text-white">1.2k</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Followers</p>
                </div>
                <div className="w-px h-8 bg-gray-200 dark:border-gray-800" />
                <div>
                  <p className="text-2xl font-bold dark:text-white">450</p>
                  <p className="text-xs font-bold text-gray-400 uppercase">Following</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <div className="flex items-center space-x-8 border-b dark:border-gray-700 mb-8 overflow-x-auto">
                <button className="pb-4 border-b-2 border-indigo-600 text-indigo-600 font-bold flex items-center space-x-2">
                  <Grid className="w-4 h-4" />
                  <span>Posts</span>
                </button>
                <button className="pb-4 text-gray-500 hover:text-gray-700 font-bold flex items-center space-x-2">
                  <Heart className="w-4 h-4" />
                  <span>Liked</span>
                </button>
                <button className="pb-4 text-gray-500 hover:text-gray-700 font-bold flex items-center space-x-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>Comments</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {userPosts.map(post => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
              
              {userPosts.length === 0 && (
                <div className="text-center py-12 bg-gray-50 dark:bg-gray-900 rounded-3xl">
                  <p className="text-gray-500">You haven't written any posts yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;

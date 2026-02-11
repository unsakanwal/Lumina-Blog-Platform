
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import PostDetail from './pages/PostDetail';
import CreatePost from './pages/CreatePost';
import Profile from './pages/Profile';
import { BlogPost, User } from './types';
import { storageService } from './services/storageService';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('lumina_theme') as 'light' | 'dark') || 'light';
  });
  const [currentUser, setCurrentUser] = useState<User>(storageService.getCurrentUser());
  const [posts, setPosts] = useState<BlogPost[]>(storageService.getPosts());

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('lumina_theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handlePostCreated = (newPost: BlogPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Navbar theme={theme} toggleTheme={toggleTheme} currentUser={currentUser} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home posts={posts} />} />
            <Route path="/blog/:slug" element={<PostDetail currentUser={currentUser} />} />
            <Route path="/create" element={<CreatePost currentUser={currentUser} onPostCreated={handlePostCreated} />} />
            <Route path="/profile" element={<Profile user={currentUser} userPosts={posts.filter(p => p.authorId === currentUser.id)} />} />
          </Routes>
        </main>

        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
              <div className="col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">L</span>
                  </div>
                  <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
                    Lumina
                  </span>
                </div>
                <p className="text-gray-500 dark:text-gray-400 max-w-sm mb-6">
                  Empowering writers and thinkers through a modern, seamless blogging experience. Join our community of over 50,000 creators.
                </p>
                <div className="flex space-x-4">
                  {['Twitter', 'GitHub', 'LinkedIn'].map(social => (
                    <a key={social} href="#" className="text-gray-400 hover:text-indigo-600 transition-colors font-medium">
                      {social}
                    </a>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="font-bold mb-4 dark:text-white">Platform</h4>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-indigo-600">Home</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Explore</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Top Stories</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Newsletter</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold mb-4 dark:text-white">Company</h4>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-indigo-600">About</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Privacy</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Terms</a></li>
                  <li><a href="#" className="hover:text-indigo-600">Help Center</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-gray-500 text-sm">
              <p>© {new Date().getFullYear()} Lumina Blog Platform. Built with React and Gemini API.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;

import React, { useState, useEffect, useMemo } from 'react';
import { User, Post } from '../types';
import { getUsers, getUserPosts } from '../services/api';
import { 
  Search, 
  User as UserIcon, 
  Mail, 
  MapPin, 
  Briefcase, 
  Loader2, 
  ChevronRight, 
  Globe, 
  Phone, 
  FileText,
  AlertCircle
} from 'lucide-react';

const UserManagement: React.FC = () => {
  // State Management
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Loading & Error States
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Effect 1: Fetch users on component mount
  useEffect(() => {
    let isMounted = true;
    
    const fetchInitialData = async () => {
      try {
        setLoadingUsers(true);
        const data = await getUsers();
        if (isMounted) {
          setUsers(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'An unexpected error occurred');
        }
      } finally {
        if (isMounted) {
          setLoadingUsers(false);
        }
      }
    };

    fetchInitialData();

    // Cleanup function to prevent state updates on unmounted component
    return () => {
      isMounted = false;
    };
  }, []);

  // Effect 2: Filter users when search query or users list changes
  useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(
      user => 
        user.name.toLowerCase().includes(query) || 
        user.email.toLowerCase().includes(query) ||
        user.username.toLowerCase().includes(query)
    );
    setFilteredUsers(filtered);
  }, [searchQuery, users]);

  // Effect 3: Fetch posts when a user is selected
  useEffect(() => {
    if (!selectedUser) {
      setPosts([]);
      return;
    }

    let isMounted = true;
    setLoadingPosts(true);

    getUserPosts(selectedUser.id)
      .then(data => {
        if (isMounted) {
          setPosts(data);
        }
      })
      .catch(err => {
        console.error("Failed to load posts", err);
        // We might want to show a toast or partial error state here, 
        // but for now we just log it to keep the UI clean or set empty posts
        if (isMounted) setPosts([]);
      })
      .finally(() => {
        if (isMounted) {
          setLoadingPosts(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [selectedUser]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-140px)] gap-6">
      {/* Left Panel: User List */}
      <div className="w-full lg:w-1/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100 bg-gray-50/50">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">Users Directory</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search users..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar">
          {loadingUsers ? (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <Loader2 className="w-6 h-6 animate-spin mb-2" />
              <span className="text-xs">Loading users...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center justify-center h-48 text-red-500 p-4 text-center">
              <AlertCircle className="w-6 h-6 mb-2" />
              <span className="text-sm">{error}</span>
              <button 
                onClick={() => window.location.reload()} 
                className="mt-2 text-xs text-blue-600 hover:underline"
              >
                Retry
              </button>
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-gray-400">
              <UserIcon className="w-8 h-8 mb-2 opacity-20" />
              <span className="text-sm">No users found</span>
            </div>
          ) : (
            <ul className="divide-y divide-gray-50">
              {filteredUsers.map(user => (
                <li key={user.id}>
                  <button
                    onClick={() => setSelectedUser(user)}
                    className={`w-full text-left p-4 transition-all duration-200 hover:bg-gray-50 flex items-center justify-between group ${
                      selectedUser?.id === user.id ? 'bg-blue-50/60 border-l-4 border-blue-500' : 'border-l-4 border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                        selectedUser?.id === user.id ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                      }`}>
                        {user.name.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <p className={`text-sm font-medium truncate ${
                          selectedUser?.id === user.id ? 'text-blue-900' : 'text-gray-900'
                        }`}>
                          {user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${
                      selectedUser?.id === user.id ? 'text-blue-500 translate-x-1' : 'text-gray-300'
                    }`} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="p-2 bg-gray-50 border-t border-gray-200 text-xs text-center text-gray-400">
          {filteredUsers.length} users loaded
        </div>
      </div>

      {/* Right Panel: User Details & Posts */}
      <div className="w-full lg:w-2/3 flex flex-col bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {selectedUser ? (
          <>
            {/* User Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
              <div className="flex items-start justify-between">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold shadow-inner border border-white/30">
                    {selectedUser.name.charAt(0)}
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold">{selectedUser.name}</h1>
                    <p className="text-blue-100">@{selectedUser.username}</p>
                    <div className="flex flex-wrap gap-3 mt-3 text-xs text-blue-100">
                      <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                        <Briefcase className="w-3 h-3" />
                        {selectedUser.company.name}
                      </div>
                      <div className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full">
                        <MapPin className="w-3 h-3" />
                        {selectedUser.address.city}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* User Meta Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-100 border-b border-gray-200 bg-white">
              <div className="p-4 flex items-center gap-3">
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm font-medium text-gray-900 truncate" title={selectedUser.email}>{selectedUser.email}</p>
                </div>
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Phone</p>
                  <p className="text-sm font-medium text-gray-900 truncate">{selectedUser.phone}</p>
                </div>
              </div>
              <div className="p-4 flex items-center gap-3">
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Website</p>
                  <p className="text-sm font-medium text-gray-900 truncate">{selectedUser.website}</p>
                </div>
              </div>
            </div>

            {/* Posts Section */}
            <div className="flex-1 bg-gray-50/30 p-6 overflow-y-auto custom-scrollbar">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-500" />
                Recent Posts
              </h3>
              
              {loadingPosts ? (
                <div className="grid grid-cols-1 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                      <div className="h-3 bg-gray-100 rounded w-full mb-2"></div>
                      <div className="h-3 bg-gray-100 rounded w-5/6"></div>
                    </div>
                  ))}
                </div>
              ) : posts.length > 0 ? (
                <div className="grid grid-cols-1 gap-4">
                  {posts.map(post => (
                    <div key={post.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
                      <h4 className="font-semibold text-gray-900 mb-2 capitalize leading-tight">
                        {post.title}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {post.body}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-gray-400">
                  <p>No posts available for this user.</p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-gray-50/50 text-gray-400 p-8 text-center">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <UserIcon className="w-10 h-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No User Selected</h3>
            <p className="max-w-xs text-sm">Select a user from the directory on the left to view their profile details and recent publications.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;

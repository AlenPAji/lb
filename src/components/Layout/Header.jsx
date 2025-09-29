import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
  const { user, logout, isAdmin, isStudent } = useAuth();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <header className="bg-gradient-to-r from-gray-900 via-black to-gray-900 border-b border-gray-800 shadow-xl sticky top-0 z-30">
      <div className="container mx-auto">
        <div className="flex items-center justify-between p-4">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green to-dark-green rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-black text-2xl font-bold">📚</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green to-white bg-clip-text text-transparent">
                  LibraryMS
                </h1>
                <p className="text-xs text-gray-400">
                  {isAdmin ? 'Administrator Portal' : 'Student Portal'}
                </p>
              </div>
            </div>
          </div>

          {/* Search Bar - Hidden on mobile, shown on desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search books, authors, or users..."
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-2 pl-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green focus:border-transparent transition-all"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>

          {/* Notifications and User Menu */}
          {user && (
            <div className="flex items-center space-x-4">
              {/* Notifications */}
              <button className="relative p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                <span className="text-xl">🔔</span>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </button>

              {/* Quick Actions */}
              <div className="hidden md:flex items-center space-x-2">
                {isAdmin && (
                  <button className="btn btn-sm bg-green hover:bg-dark-green text-black font-medium">
                    ➕ Quick Add
                  </button>
                )}
                {isStudent && (
                  <button className="btn btn-sm btn-outline">
                    🔍 Browse
                  </button>
                )}
              </div>

              {/* User Dropdown */}
              <div className="relative">
                <button
                  onClick={toggleDropdown}
                  className="flex items-center space-x-3 p-2 hover:bg-gray-800 rounded-xl transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {user?.username?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="font-medium text-white text-sm">{user.username}</p>
                    <div className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${isAdmin ? 'bg-green' : 'bg-blue-400'}`}></div>
                      <span className="text-xs text-gray-400">
                        {isAdmin ? 'Admin' : 'Student'}
                      </span>
                    </div>
                  </div>
                  <span className="text-gray-400 text-sm">
                    {showDropdown ? '▲' : '▼'}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {showDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-10"
                      onClick={() => setShowDropdown(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 bg-gray-800 border border-gray-700 rounded-xl shadow-2xl z-20 overflow-hidden">
                      {/* User Info */}
                      <div className="p-4 bg-gradient-to-r from-gray-800 to-gray-700 border-b border-gray-600">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">
                              {user?.username?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-white">{user.username}</p>
                            <p className="text-sm text-gray-300">{user.email}</p>
                            <div className="flex items-center mt-1">
                              <div className={`w-2 h-2 rounded-full mr-2 ${isAdmin ? 'bg-green' : 'bg-blue-400'}`}></div>
                              <span className="text-xs text-gray-400">
                                {isAdmin ? 'Administrator' : 'Student'}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <div className="py-2">
                        <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                          <span>👤</span>
                          <span>My Profile</span>
                        </button>
                        <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                          <span>⚙️</span>
                          <span>Settings</span>
                        </button>
                        {isStudent && (
                          <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                            <span>📚</span>
                            <span>My Books</span>
                          </button>
                        )}
                        {isAdmin && (
                          <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                            <span>📊</span>
                            <span>Analytics</span>
                          </button>
                        )}
                        <div className="border-t border-gray-600 my-2"></div>
                        <button className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                          <span>❓</span>
                          <span>Help & Support</span>
                        </button>
                        <button 
                          onClick={handleLogout}
                          className="w-full flex items-center space-x-3 px-4 py-2 text-red-400 hover:bg-red-900 hover:text-red-300 transition-colors"
                        >
                          <span>🚪</span>
                          <span>Logout</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 pl-10 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green focus:border-transparent"
            />
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <span className="text-gray-400">🔍</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
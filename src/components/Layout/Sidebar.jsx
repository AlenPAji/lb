import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const { user, isAdmin, isStudent } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const adminMenuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '📊',
      description: 'Overview & Statistics'
    },
    {
      id: 'add-book',
      label: 'Add Book',
      icon: '➕',
      description: 'Add New Books'
    },
    {
      id: 'manage-books',
      label: 'Manage Books',
      icon: '📚',
      description: 'View & Edit Books'
    },
    {
      id: 'borrowed-books',
      label: 'Borrowed Books',
      icon: '📖',
      description: 'Track Borrowings'
    },
    {
      id: 'users',
      label: 'Manage Users',
      icon: '👥',
      description: 'User Management'
    }
  ];

  const studentMenuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '🏠',
      description: 'Home Overview'
    },
    {
      id: 'browse-books',
      label: 'Browse Books',
      icon: '🔍',
      description: 'Search & Discover'
    },
    {
      id: 'my-books',
      label: 'My Books',
      icon: '📖',
      description: 'Currently Borrowed'
    },
    {
      id: 'history',
      label: 'History',
      icon: '📋',
      description: 'Borrowing History'
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: '👤',
      description: 'Account Settings'
    }
  ];

  const menuItems = isAdmin ? adminMenuItems : studentMenuItems;

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {!isCollapsed && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        flex flex-col
        bg-gradient-to-b from-gray-900 via-gray-900 to-black
        border-r border-gray-800
        transition-all duration-300 ease-in-out
        ${isCollapsed ? 'w-16' : 'w-72'}
        ${isCollapsed ? 'lg:w-16' : 'lg:w-72'}
        shadow-2xl
      `}>
        
        {/* Sidebar Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green to-dark-green rounded-lg flex items-center justify-center">
                <span className="text-black text-xl font-bold">LM</span>
              </div>
              <div>
                <h2 className="text-white font-semibold text-lg">LibraryMS</h2>
                <p className="text-gray-400 text-xs">{isAdmin ? 'Admin Panel' : 'Student Portal'}</p>
              </div>
            </div>
          )}
          
          <button
            onClick={toggleCollapse}
            className="p-2 rounded-lg bg-gray-800 hover:bg-gray-700 transition-colors"
          >
            <span className="text-white text-sm">
              {isCollapsed ? '→' : '←'}
            </span>
          </button>
        </div>

        {/* User Info */}
        <div className="p-4 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{user?.username}</p>
                <p className="text-gray-400 text-xs truncate">{user?.email}</p>
                <div className="flex items-center mt-1">
                  <div className={`w-2 h-2 rounded-full mr-2 ${isAdmin ? 'bg-green' : 'bg-blue-400'}`}></div>
                  <span className="text-xs text-gray-300">
                    {isAdmin ? 'Administrator' : 'Student'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`
                w-full flex items-center space-x-3 p-3 rounded-xl
                transition-all duration-200 ease-in-out
                group relative
                ${activeTab === item.id
                  ? 'bg-gradient-to-r from-green to-dark-green text-black shadow-lg'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }
                ${isCollapsed ? 'justify-center' : 'justify-start'}
              `}
            >
              <span className={`text-xl ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}>
                {item.icon}
              </span>
              
              {!isCollapsed && (
                <div className="flex-1 text-left">
                  <div className={`font-medium ${activeTab === item.id ? 'text-black' : ''}`}>
                    {item.label}
                  </div>
                  <div className={`text-xs opacity-75 ${activeTab === item.id ? 'text-black' : 'text-gray-400'}`}>
                    {item.description}
                  </div>
                </div>
              )}

              {/* Active indicator */}
              {activeTab === item.id && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-black rounded-r-full"></div>
              )}

              {/* Tooltip for collapsed state */}
              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {item.label}
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                </div>
              )}
            </button>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-800">
          {!isCollapsed && (
            <div className="space-y-3">
              {/* Quick Stats */}
              <div className="bg-gray-800 rounded-lg p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400">Status</span>
                  <span className="text-green">Online</span>
                </div>
                <div className="flex items-center justify-between text-xs mt-1">
                  <span className="text-gray-400">Session</span>
                  <span className="text-gray-300">Active</span>
                </div>
              </div>

              {/* Help Button */}
              <button className="w-full flex items-center space-x-2 p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors">
                <span>❓</span>
                <span className="text-sm">Help & Support</span>
              </button>
            </div>
          )}
          
          {isCollapsed && (
            <div className="flex flex-col space-y-2">
              <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition-colors group relative">
                <span>❓</span>
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-800 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  Help & Support
                  <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                </div>
              </button>
              <div className="w-3 h-3 bg-green rounded-full mx-auto"></div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsCollapsed(false)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2 bg-gray-900 text-white rounded-lg shadow-lg"
      >
        <span className="text-xl">☰</span>
      </button>
    </>
  );
};

export default Sidebar;
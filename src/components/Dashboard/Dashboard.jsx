import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';
import Sidebar from '../Layout/Sidebar';

// Admin Components
import AdminDashboard from '../Admin/AdminDashboard';
import AddBook from '../Admin/AddBook';
import BorrowedBooks from '../Admin/BorrowedBooks';

// Student Components
import StudentDashboard from '../Student/StudentDashboard';
import BorrowingHistory from '../Student/BorrowingHistory';

const Dashboard = () => {
  const { user, isAdmin, isStudent } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    if (isAdmin) {
      switch (activeTab) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'add-book':
          return <AddBook />;
        case 'manage-books':
          return <ManageBooks />;
        case 'borrowed-books':
          return <BorrowedBooks />;
        case 'users':
          return <ManageUsers />;
        default:
          return <AdminDashboard />;
      }
    } else if (isStudent) {
      switch (activeTab) {
        case 'dashboard':
          return <StudentDashboard />;
        case 'browse-books':
          return <BrowseBooks />;
        case 'my-books':
          return <MyBorrowedBooks />;
        case 'history':
          return <BorrowingHistory />;
        case 'profile':
          return <StudentProfile />;
        default:
          return <StudentDashboard />;
      }
    }

    return <div className="text-center py-12 text-gray-400">Access Denied</div>;
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      <Header />
      
      <div className="flex flex-1 relative">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className="flex-1 overflow-auto bg-gradient-to-br from-black via-gray-900 to-black">
          <div className="p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
              {/* Page Header */}
              <div className="mb-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-white mb-2">
                      {getPageTitle(activeTab, isAdmin)}
                    </h1>
                    <p className="text-gray-400">
                      {getPageDescription(activeTab, isAdmin)}
                    </p>
                  </div>
                  
                  {/* Breadcrumb */}
                  <div className="hidden md:flex items-center space-x-2 text-sm text-gray-400">
                    <span>{isAdmin ? 'Admin' : 'Student'}</span>
                    <span>/</span>
                    <span className="text-green capitalize">{activeTab.replace('-', ' ')}</span>
                  </div>
                </div>
              </div>

              {/* Main Content */}
              <div className="fade-in">
                {renderContent()}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
};

// Helper functions for page titles and descriptions
const getPageTitle = (activeTab, isAdmin) => {
  const titles = {
    dashboard: isAdmin ? 'Admin Dashboard' : 'Student Dashboard',
    'add-book': 'Add New Book',
    'manage-books': 'Manage Books',
    'borrowed-books': 'Borrowed Books',
    users: 'Manage Users',
    'browse-books': 'Browse Books',
    'my-books': 'My Books',
    history: 'Borrowing History',
    profile: 'My Profile'
  };
  return titles[activeTab] || 'Dashboard';
};

const getPageDescription = (activeTab, isAdmin) => {
  const descriptions = {
    dashboard: isAdmin 
      ? 'Monitor library operations and view system analytics' 
      : 'View your borrowing activity and discover new books',
    'add-book': 'Add new books to the library inventory',
    'manage-books': 'View, edit, and organize library books',
    'borrowed-books': 'Track all borrowed books and manage returns',
    users: 'Manage student accounts and user permissions',
    'browse-books': 'Search and discover available books',
    'my-books': 'View and manage your currently borrowed books',
    history: 'Complete history of your borrowing activity',
    profile: 'Manage your account settings and preferences'
  };
  return descriptions[activeTab] || 'Welcome to LibraryMS';
};

// Placeholder components for missing views
const ManageBooks = () => (
  <div className="space-y-6">
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Book Management</h2>
        <p className="text-gray-400">Comprehensive book inventory management</p>
      </div>
      
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">📚</span>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">Book Management Center</h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          This comprehensive feature will provide complete control over your library's book inventory, 
          allowing you to efficiently manage all aspects of your collection.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔍</div>
            <h4 className="font-semibold text-white mb-2">Advanced Search</h4>
            <p className="text-sm text-gray-400">Search books by title, author, ISBN, or genre with powerful filters</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">✏️</div>
            <h4 className="font-semibold text-white mb-2">Bulk Edit</h4>
            <p className="text-sm text-gray-400">Edit multiple book records simultaneously for efficient management</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-white mb-2">Analytics</h4>
            <p className="text-sm text-gray-400">View detailed statistics about book popularity and availability</p>
          </div>
        </div>
        
        <button className="btn btn-primary mt-8">
          Coming Soon
        </button>
      </div>
    </div>
  </div>
);

const ManageUsers = () => (
  <div className="space-y-6">
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">User Management</h2>
        <p className="text-gray-400">Manage student accounts and permissions</p>
      </div>
      
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-green to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">👥</span>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">User Management Portal</h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Complete user administration system for managing student accounts, permissions, 
          and monitoring user activity across the library system.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">👤</div>
            <h4 className="font-semibold text-white mb-2">User Profiles</h4>
            <p className="text-sm text-gray-400">View and edit detailed user information and preferences</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔒</div>
            <h4 className="font-semibold text-white mb-2">Permissions</h4>
            <p className="text-sm text-gray-400">Manage user roles and access control settings</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">📈</div>
            <h4 className="font-semibold text-white mb-2">Activity Tracking</h4>
            <p className="text-sm text-gray-400">Monitor user borrowing patterns and system usage</p>
          </div>
        </div>
        
        <button className="btn btn-primary mt-8">
          Coming Soon
        </button>
      </div>
    </div>
  </div>
);

const BrowseBooks = () => (
  <div className="space-y-6">
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">Browse Books</h2>
        <p className="text-gray-400">Discover and explore our book collection</p>
      </div>
      
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">🔍</span>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">Book Discovery Center</h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Explore our extensive collection with advanced search capabilities, 
          personalized recommendations, and detailed book information.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">📖</div>
            <h4 className="font-semibold text-white mb-2">Smart Search</h4>
            <p className="text-sm text-gray-400">Find books using natural language queries and smart filters</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">⭐</div>
            <h4 className="font-semibold text-white mb-2">Recommendations</h4>
            <p className="text-sm text-gray-400">Get personalized book suggestions based on your reading history</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">💾</div>
            <h4 className="font-semibold text-white mb-2">Wishlist</h4>
            <p className="text-sm text-gray-400">Save books to your wishlist and get notified when available</p>
          </div>
        </div>
        
        <button className="btn btn-primary mt-8">
          Coming Soon
        </button>
      </div>
    </div>
  </div>
);

const MyBorrowedBooks = () => (
  <div className="space-y-6">
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">My Borrowed Books</h2>
        <p className="text-gray-400">Manage your currently borrowed books</p>
      </div>
      
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-green rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">📖</span>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">My Current Books</h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          View and manage all your currently borrowed books, check due dates, 
          renew loans, and track your reading progress.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">📅</div>
            <h4 className="font-semibold text-white mb-2">Due Date Tracking</h4>
            <p className="text-sm text-gray-400">Never miss a return date with smart notifications</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔄</div>
            <h4 className="font-semibold text-white mb-2">Easy Renewals</h4>
            <p className="text-sm text-gray-400">Extend your borrowing period with one-click renewals</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">📊</div>
            <h4 className="font-semibold text-white mb-2">Reading Progress</h4>
            <p className="text-sm text-gray-400">Track your reading goals and achievements</p>
          </div>
        </div>
        
        <button className="btn btn-primary mt-8">
          Coming Soon
        </button>
      </div>
    </div>
  </div>
);

const StudentProfile = () => (
  <div className="space-y-6">
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">My Profile</h2>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>
      
      <div className="text-center py-16">
        <div className="w-24 h-24 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-4xl">👤</span>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-4">Profile Management</h3>
        <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
          Customize your profile, manage security settings, update preferences, 
          and control your library experience.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">✏️</div>
            <h4 className="font-semibold text-white mb-2">Personal Info</h4>
            <p className="text-sm text-gray-400">Update your contact information and profile details</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔐</div>
            <h4 className="font-semibold text-white mb-2">Security</h4>
            <p className="text-sm text-gray-400">Manage passwords and security preferences</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg">
            <div className="text-3xl mb-3">🔔</div>
            <h4 className="font-semibold text-white mb-2">Notifications</h4>
            <p className="text-sm text-gray-400">Control how and when you receive updates</p>
          </div>
        </div>
        
        <button className="btn btn-primary mt-8">
          Coming Soon
        </button>
      </div>
    </div>
  </div>
);

export default Dashboard;
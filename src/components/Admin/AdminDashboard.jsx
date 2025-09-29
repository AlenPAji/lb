import React, { useState } from 'react';

const AdminDashboard = () => {
  const [stats] = useState({
    totalBooks: 1250,
    borrowedBooks: 89,
    overdueBooks: 12,
    totalStudents: 456,
    newBooksThisMonth: 25,
    totalFines: 234.50
  });

  const [recentActivities] = useState([
    {
      id: 1,
      type: 'borrow',
      message: 'John Doe borrowed "The Great Gatsby"',
      time: '2 hours ago',
      icon: '📖'
    },
    {
      id: 2,
      type: 'return',
      message: 'Jane Smith returned "To Kill a Mockingbird"',
      time: '4 hours ago',
      icon: '📚'
    },
    {
      id: 3,
      type: 'add',
      message: 'New book "1984" added to library',
      time: '6 hours ago',
      icon: '➕'
    },
    {
      id: 4,
      type: 'overdue',
      message: 'Book "Pride and Prejudice" is overdue',
      time: '1 day ago',
      icon: '⚠️'
    },
    {
      id: 5,
      type: 'register',
      message: 'New student Sarah Wilson registered',
      time: '2 days ago',
      icon: '👤'
    }
  ]);

  const [popularBooks] = useState([
    { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', borrowed: 45 },
    { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', borrowed: 38 },
    { id: 3, title: '1984', author: 'George Orwell', borrowed: 35 },
    { id: 4, title: 'Pride and Prejudice', author: 'Jane Austen', borrowed: 32 },
    { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', borrowed: 28 }
  ]);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <div className="card-header">
          <h1 className="card-title text-3xl">Admin Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening in your library today.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="card bg-gradient-to-br from-green-900 to-green-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm font-medium">Total Books</p>
              <p className="text-3xl font-bold text-white">{stats.totalBooks.toLocaleString()}</p>
              <p className="text-green-200 text-sm">
                +{stats.newBooksThisMonth} this month
              </p>
            </div>
            <div className="text-4xl">📚</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-blue-900 to-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm font-medium">Currently Borrowed</p>
              <p className="text-3xl font-bold text-white">{stats.borrowedBooks}</p>
              <p className="text-blue-200 text-sm">
                {((stats.borrowedBooks / stats.totalBooks) * 100).toFixed(1)}% of total
              </p>
            </div>
            <div className="text-4xl">📖</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-red-900 to-red-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-200 text-sm font-medium">Overdue Books</p>
              <p className="text-3xl font-bold text-white">{stats.overdueBooks}</p>
              <p className="text-red-200 text-sm">
                Needs attention
              </p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-purple-900 to-purple-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm font-medium">Total Students</p>
              <p className="text-3xl font-bold text-white">{stats.totalStudents}</p>
              <p className="text-purple-200 text-sm">
                Active members
              </p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-900 to-yellow-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-200 text-sm font-medium">Total Fines</p>
              <p className="text-3xl font-bold text-white">${stats.totalFines}</p>
              <p className="text-yellow-200 text-sm">
                Outstanding amount
              </p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-indigo-900 to-indigo-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-indigo-200 text-sm font-medium">Availability Rate</p>
              <p className="text-3xl font-bold text-white">
                {(((stats.totalBooks - stats.borrowedBooks) / stats.totalBooks) * 100).toFixed(1)}%
              </p>
              <p className="text-indigo-200 text-sm">
                Books available
              </p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>
      </div>

      {/* Charts and Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Activities</h3>
            <p className="text-gray-400">Latest library transactions and events</p>
          </div>

          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                <div className="text-2xl">{activity.icon}</div>
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.message}</p>
                  <p className="text-gray-400 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button className="btn btn-outline w-full">
              View All Activities
            </button>
          </div>
        </div>

        {/* Popular Books */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Most Popular Books</h3>
            <p className="text-gray-400">Books with highest borrowing frequency</p>
          </div>

          <div className="space-y-4">
            {popularBooks.map((book, index) => (
              <div key={book.id} className="flex items-center space-x-4 p-3 bg-gray-800 rounded-lg">
                <div className="w-8 h-8 bg-green rounded-full flex items-center justify-center text-black font-bold">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <h4 className="text-white font-medium">{book.title}</h4>
                  <p className="text-gray-400 text-sm">by {book.author}</p>
                </div>
                <div className="text-right">
                  <p className="text-green font-medium">{book.borrowed}</p>
                  <p className="text-gray-400 text-xs">borrows</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button className="btn btn-outline w-full">
              View All Books
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Quick Actions</h3>
          <p className="text-gray-400">Common administrative tasks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button className="btn btn-primary flex flex-col items-center p-6">
            <span className="text-3xl mb-2">➕</span>
            <span>Add New Book</span>
          </button>
          
          <button className="btn btn-outline flex flex-col items-center p-6">
            <span className="text-3xl mb-2">👥</span>
            <span>Manage Users</span>
          </button>
          
          <button className="btn btn-outline flex flex-col items-center p-6">
            <span className="text-3xl mb-2">📊</span>
            <span>Generate Report</span>
          </button>
          
          <button className="btn btn-outline flex flex-col items-center p-6">
            <span className="text-3xl mb-2">⚙️</span>
            <span>System Settings</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
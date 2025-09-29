import React, { useState } from 'react';

const StudentDashboard = () => {
  const [stats] = useState({
    currentlyBorrowed: 3,
    totalBorrowed: 27,
    overdueBooks: 1,
    finesOwed: 5.00,
    memberSince: '2023-09-15'
  });

  const [currentBooks] = useState([
    {
      id: 1,
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      borrowDate: '2024-01-15',
      dueDate: '2024-02-15',
      isOverdue: false
    },
    {
      id: 2,
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      borrowDate: '2024-01-10',
      dueDate: '2024-02-10',
      isOverdue: true
    },
    {
      id: 3,
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      borrowDate: '2024-01-20',
      dueDate: '2024-02-20',
      isOverdue: false
    }
  ]);

  const [recentActivity] = useState([
    {
      id: 1,
      action: 'Borrowed',
      bookTitle: 'The Great Gatsby',
      date: '2024-01-15',
      icon: '📖'
    },
    {
      id: 2,
      action: 'Returned',
      bookTitle: '1984',
      date: '2024-01-12',
      icon: '📚'
    },
    {
      id: 3,
      action: 'Borrowed',
      bookTitle: 'To Kill a Mockingbird',
      date: '2024-01-10',
      icon: '📖'
    },
    {
      id: 4,
      action: 'Returned',
      bookTitle: 'The Catcher in the Rye',
      date: '2024-01-08',
      icon: '📚'
    }
  ]);

  const [recommendations] = useState([
    {
      id: 1,
      title: 'Brave New World',
      author: 'Aldous Huxley',
      reason: 'Similar to 1984',
      available: true
    },
    {
      id: 2,
      title: 'Fahrenheit 451',
      author: 'Ray Bradbury',
      reason: 'Classic dystopian fiction',
      available: true
    },
    {
      id: 3,
      title: 'Lord of the Flies',
      author: 'William Golding',
      reason: 'Based on your reading history',
      available: false
    }
  ]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getDaysUntilDue = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getDueDateStatus = (dueDate) => {
    const daysUntilDue = getDaysUntilDue(dueDate);
    
    if (daysUntilDue < 0) {
      return { status: 'overdue', text: `${Math.abs(daysUntilDue)} days overdue`, color: 'text-red-400' };
    } else if (daysUntilDue <= 3) {
      return { status: 'due-soon', text: `Due in ${daysUntilDue} days`, color: 'text-yellow-400' };
    } else {
      return { status: 'ok', text: `Due in ${daysUntilDue} days`, color: 'text-gray-400' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card">
        <div className="card-header">
          <h1 className="card-title text-3xl">Student Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's your library activity overview.</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card bg-gradient-to-br from-blue-900 to-blue-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm font-medium">Currently Borrowed</p>
              <p className="text-3xl font-bold text-white">{stats.currentlyBorrowed}</p>
              <p className="text-blue-200 text-sm">Active books</p>
            </div>
            <div className="text-4xl">📖</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-green-900 to-green-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm font-medium">Total Borrowed</p>
              <p className="text-3xl font-bold text-white">{stats.totalBorrowed}</p>
              <p className="text-green-200 text-sm">All time</p>
            </div>
            <div className="text-4xl">📚</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-red-900 to-red-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-200 text-sm font-medium">Overdue Books</p>
              <p className="text-3xl font-bold text-white">{stats.overdueBooks}</p>
              <p className="text-red-200 text-sm">Return ASAP</p>
            </div>
            <div className="text-4xl">⚠️</div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-yellow-900 to-yellow-800">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-200 text-sm font-medium">Fines Owed</p>
              <p className="text-3xl font-bold text-white">${stats.finesOwed}</p>
              <p className="text-yellow-200 text-sm">Outstanding</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>
      </div>

      {/* Current Books and Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Currently Borrowed Books */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Currently Borrowed Books</h3>
            <p className="text-gray-400">Books you have checked out</p>
          </div>

          <div className="space-y-4">
            {currentBooks.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <div className="text-6xl mb-4">📚</div>
                <p>No books currently borrowed</p>
                <button className="btn btn-primary mt-4">Browse Books</button>
              </div>
            ) : (
              currentBooks.map((book) => {
                const dueDateInfo = getDueDateStatus(book.dueDate);
                return (
                  <div key={book.id} className="p-4 bg-gray-800 rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium text-white">{book.title}</h4>
                        <p className="text-gray-400 text-sm">by {book.author}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-medium ${dueDateInfo.color}`}>
                          {dueDateInfo.text}
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-sm text-gray-400">
                      <span>Borrowed: {formatDate(book.borrowDate)}</span>
                      <span>Due: {formatDate(book.dueDate)}</span>
                    </div>
                    {dueDateInfo.status === 'overdue' && (
                      <div className="mt-2 p-2 bg-red-900/50 border border-red-700 rounded text-red-200 text-sm">
                        This book is overdue. Please return it immediately to avoid additional fines.
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {currentBooks.length > 0 && (
            <div className="mt-6">
              <button className="btn btn-outline w-full">View All Borrowed Books</button>
            </div>
          )}
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Activity</h3>
            <p className="text-gray-400">Your latest library transactions</p>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-800 rounded-lg">
                <div className="text-2xl">{activity.icon}</div>
                <div className="flex-1">
                  <p className="text-white text-sm">
                    <span className="font-medium">{activity.action}</span> "{activity.bookTitle}"
                  </p>
                  <p className="text-gray-400 text-xs">{formatDate(activity.date)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button className="btn btn-outline w-full">View Full History</button>
          </div>
        </div>
      </div>

      {/* Recommendations and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Book Recommendations */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recommended for You</h3>
            <p className="text-gray-400">Books you might enjoy</p>
          </div>

          <div className="space-y-4">
            {recommendations.map((book) => (
              <div key={book.id} className="p-4 bg-gray-800 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-medium text-white">{book.title}</h4>
                    <p className="text-gray-400 text-sm">by {book.author}</p>
                    <p className="text-green text-xs mt-1">{book.reason}</p>
                  </div>
                  <div>
                    {book.available ? (
                      <button className="btn btn-sm btn-primary">Borrow</button>
                    ) : (
                      <span className="text-xs text-red-400">Unavailable</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <button className="btn btn-outline w-full">Browse All Books</button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
            <p className="text-gray-400">Common tasks and information</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="btn btn-outline flex flex-col items-center p-6">
              <span className="text-3xl mb-2">🔍</span>
              <span className="text-sm">Search Books</span>
            </button>
            
            <button className="btn btn-outline flex flex-col items-center p-6">
              <span className="text-3xl mb-2">📋</span>
              <span className="text-sm">View History</span>
            </button>
            
            <button className="btn btn-outline flex flex-col items-center p-6">
              <span className="text-3xl mb-2">🔄</span>
              <span className="text-sm">Renew Books</span>
            </button>
            
            <button className="btn btn-outline flex flex-col items-center p-6">
              <span className="text-3xl mb-2">👤</span>
              <span className="text-sm">My Profile</span>
            </button>
          </div>

          {/* Member Info */}
          <div className="mt-6 p-4 bg-gray-800 rounded-lg">
            <h4 className="text-sm font-medium text-green mb-2">Membership Information</h4>
            <div className="text-xs text-gray-300 space-y-1">
              <p><strong>Member since:</strong> {formatDate(stats.memberSince)}</p>
              <p><strong>Books borrowed:</strong> {stats.totalBorrowed} total</p>
              <p><strong>Current status:</strong> 
                <span className={stats.overdueBooks > 0 ? 'text-red-400 ml-1' : 'text-green ml-1'}>
                  {stats.overdueBooks > 0 ? 'Has Overdue Books' : 'Good Standing'}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
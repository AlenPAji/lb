import React, { useState, useEffect } from 'react';

const BorrowingHistory = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('borrowDate');
  const [sortOrder, setSortOrder] = useState('desc');

  // Mock data for borrowing history
  const mockHistory = [
    {
      id: 1,
      bookTitle: "The Great Gatsby",
      bookAuthor: "F. Scott Fitzgerald",
      borrowDate: "2024-01-15",
      dueDate: "2024-02-15",
      returnDate: null,
      status: "borrowed",
      renewalCount: 0,
      fineAmount: 0
    },
    {
      id: 2,
      bookTitle: "To Kill a Mockingbird",
      bookAuthor: "Harper Lee",
      borrowDate: "2024-01-10",
      dueDate: "2024-02-10",
      returnDate: null,
      status: "overdue",
      renewalCount: 1,
      fineAmount: 5.00
    },
    {
      id: 3,
      bookTitle: "1984",
      bookAuthor: "George Orwell",
      borrowDate: "2024-01-05",
      dueDate: "2024-02-05",
      returnDate: "2024-02-01",
      status: "returned",
      renewalCount: 0,
      fineAmount: 0
    },
    {
      id: 4,
      bookTitle: "Pride and Prejudice",
      bookAuthor: "Jane Austen",
      borrowDate: "2023-12-20",
      dueDate: "2024-01-20",
      returnDate: "2024-01-18",
      status: "returned",
      renewalCount: 1,
      fineAmount: 0
    },
    {
      id: 5,
      bookTitle: "The Catcher in the Rye",
      bookAuthor: "J.D. Salinger",
      borrowDate: "2023-12-15",
      dueDate: "2024-01-15",
      returnDate: "2024-01-20",
      status: "returned-late",
      renewalCount: 0,
      fineAmount: 2.50
    },
    {
      id: 6,
      bookTitle: "Brave New World",
      bookAuthor: "Aldous Huxley",
      borrowDate: "2023-12-01",
      dueDate: "2024-01-01",
      returnDate: "2023-12-28",
      status: "returned",
      renewalCount: 0,
      fineAmount: 0
    },
    {
      id: 7,
      bookTitle: "Fahrenheit 451",
      bookAuthor: "Ray Bradbury",
      borrowDate: "2023-11-20",
      dueDate: "2023-12-20",
      returnDate: "2023-12-15",
      status: "returned",
      renewalCount: 2,
      fineAmount: 0
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchHistory = async () => {
      setIsLoading(true);
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setHistory(mockHistory);
      setIsLoading(false);
    };

    fetchHistory();
  }, []);

  const handleRenewBook = async (bookId) => {
    try {
      // TODO: Replace with actual API call
      setHistory(prev => 
        prev.map(book => 
          book.id === bookId 
            ? { 
                ...book, 
                renewalCount: book.renewalCount + 1,
                dueDate: new Date(new Date(book.dueDate).getTime() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
              }
            : book
        )
      );
    } catch (error) {
      console.error('Error renewing book:', error);
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      borrowed: { bg: 'bg-blue-900', text: 'text-blue-200', label: 'Currently Borrowed' },
      overdue: { bg: 'bg-red-900', text: 'text-red-200', label: 'Overdue' },
      returned: { bg: 'bg-green-900', text: 'text-green-200', label: 'Returned' },
      'returned-late': { bg: 'bg-yellow-900', text: 'text-yellow-200', label: 'Returned Late' }
    };

    const config = statusConfig[status] || statusConfig.borrowed;

    return (
      <span className={`px-2 py-1 text-xs rounded-full ${config.bg} ${config.text} font-medium`}>
        {config.label}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString();
  };

  const sortedAndFilteredHistory = React.useMemo(() => {
    let filtered = history.filter(book => {
      const matchesSearch = 
        book.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.bookAuthor.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter = filterStatus === 'all' || book.status === filterStatus;

      return matchesSearch && matchesFilter;
    });

    // Sort the filtered results
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      // Handle date sorting
      if (sortBy.includes('Date')) {
        aValue = new Date(aValue || '1970-01-01');
        bValue = new Date(bValue || '1970-01-01');
      }

      if (sortOrder === 'asc') {
        return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
      } else {
        return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
      }
    });

    return filtered;
  }, [history, searchTerm, filterStatus, sortBy, sortOrder]);

  const stats = React.useMemo(() => {
    return {
      totalBorrowed: history.length,
      currentlyBorrowed: history.filter(book => book.status === 'borrowed' || book.status === 'overdue').length,
      totalReturned: history.filter(book => book.status === 'returned' || book.status === 'returned-late').length,
      totalFines: history.reduce((sum, book) => sum + book.fineAmount, 0)
    };
  }, [history]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading your borrowing history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">My Borrowing History</h2>
          <p className="text-gray-400">Complete record of all your library transactions</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green">{stats.totalBorrowed}</div>
            <div className="text-sm text-gray-400">Total Books Borrowed</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">{stats.currentlyBorrowed}</div>
            <div className="text-sm text-gray-400">Currently Borrowed</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-purple-400">{stats.totalReturned}</div>
            <div className="text-sm text-gray-400">Books Returned</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">${stats.totalFines.toFixed(2)}</div>
            <div className="text-sm text-gray-400">Total Fines Paid</div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by book title or author..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
            >
              <option value="all">All Status</option>
              <option value="borrowed">Currently Borrowed</option>
              <option value="overdue">Overdue</option>
              <option value="returned">Returned</option>
              <option value="returned-late">Returned Late</option>
            </select>
            
            <select
              value={`${sortBy}-${sortOrder}`}
              onChange={(e) => {
                const [field, order] = e.target.value.split('-');
                setSortBy(field);
                setSortOrder(order);
              }}
              className="form-input"
            >
              <option value="borrowDate-desc">Borrow Date (Newest)</option>
              <option value="borrowDate-asc">Borrow Date (Oldest)</option>
              <option value="dueDate-desc">Due Date (Latest)</option>
              <option value="dueDate-asc">Due Date (Earliest)</option>
              <option value="bookTitle-asc">Title (A-Z)</option>
              <option value="bookTitle-desc">Title (Z-A)</option>
            </select>
          </div>
        </div>

        {/* History Table */}
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Book Details</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Renewals</th>
                <th>Fine</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedAndFilteredHistory.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-400">
                    {searchTerm || filterStatus !== 'all' 
                      ? 'No matching records found' 
                      : 'No borrowing history yet'
                    }
                  </td>
                </tr>
              ) : (
                sortedAndFilteredHistory.map((book) => (
                  <tr key={book.id}>
                    <td>
                      <div>
                        <div className="font-medium text-white">{book.bookTitle}</div>
                        <div className="text-sm text-gray-400">by {book.bookAuthor}</div>
                      </div>
                    </td>
                    <td>{formatDate(book.borrowDate)}</td>
                    <td>{formatDate(book.dueDate)}</td>
                    <td>{formatDate(book.returnDate)}</td>
                    <td>{getStatusBadge(book.status)}</td>
                    <td>
                      <span className="text-gray-400">{book.renewalCount}</span>
                    </td>
                    <td>
                      {book.fineAmount > 0 ? (
                        <span className="text-red-400">${book.fineAmount.toFixed(2)}</span>
                      ) : (
                        <span className="text-gray-400">$0.00</span>
                      )}
                    </td>
                    <td>
                      {book.status === 'borrowed' && book.renewalCount < 2 && (
                        <button
                          onClick={() => handleRenewBook(book.id)}
                          className="btn btn-sm btn-outline"
                        >
                          Renew
                        </button>
                      )}
                      {book.status === 'overdue' && (
                        <span className="text-red-400 text-xs">Return Required</span>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Export Options */}
        <div className="mt-6 flex gap-4">
          <button className="btn btn-outline">
            📄 Export as PDF
          </button>
          <button className="btn btn-outline">
            📊 Export as CSV
          </button>
        </div>
      </div>
    </div>
  );
};

export default BorrowingHistory;
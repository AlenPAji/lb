import React, { useState, useEffect } from 'react';

const BorrowedBooks = () => {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data for borrowed books
  const mockBorrowedBooks = [
    {
      id: 1,
      bookTitle: "The Great Gatsby",
      bookAuthor: "F. Scott Fitzgerald",
      borrowerName: "John Doe",
      borrowerUsername: "johndoe",
      borrowDate: "2024-01-15",
      dueDate: "2024-02-15",
      returnDate: null,
      status: "borrowed",
      fineAmount: 0
    },
    {
      id: 2,
      bookTitle: "To Kill a Mockingbird",
      bookAuthor: "Harper Lee",
      borrowerName: "Jane Smith",
      borrowerUsername: "janesmith",
      borrowDate: "2024-01-10",
      dueDate: "2024-02-10",
      returnDate: null,
      status: "overdue",
      fineAmount: 5.00
    },
    {
      id: 3,
      bookTitle: "1984",
      bookAuthor: "George Orwell",
      borrowerName: "Mike Johnson",
      borrowerUsername: "mikej",
      borrowDate: "2024-01-05",
      dueDate: "2024-02-05",
      returnDate: "2024-02-01",
      status: "returned",
      fineAmount: 0
    },
    {
      id: 4,
      bookTitle: "Pride and Prejudice",
      bookAuthor: "Jane Austen",
      borrowerName: "Sarah Wilson",
      borrowerUsername: "sarahw",
      borrowDate: "2024-01-20",
      dueDate: "2024-02-20",
      returnDate: null,
      status: "borrowed",
      fineAmount: 0
    }
  ];

  useEffect(() => {
    // Simulate API call
    const fetchBorrowedBooks = async () => {
      setIsLoading(true);
      // TODO: Replace with actual API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBorrowedBooks(mockBorrowedBooks);
      setIsLoading(false);
    };

    fetchBorrowedBooks();
  }, []);

  const handleReturnBook = async (bookId) => {
    try {
      // TODO: Replace with actual API call
      setBorrowedBooks(prev => 
        prev.map(book => 
          book.id === bookId 
            ? { ...book, status: 'returned', returnDate: new Date().toISOString().split('T')[0] }
            : book
        )
      );
    } catch (error) {
      console.error('Error returning book:', error);
    }
  };

  const filteredBooks = borrowedBooks.filter(book => {
    const matchesSearch = 
      book.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.bookAuthor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.borrowerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.borrowerUsername.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesFilter = filterStatus === 'all' || book.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  const getStatusBadge = (status) => {
    const statusConfig = {
      borrowed: { bg: 'bg-blue-900', text: 'text-blue-200', label: 'Borrowed' },
      overdue: { bg: 'bg-red-900', text: 'text-red-200', label: 'Overdue' },
      returned: { bg: 'bg-green-900', text: 'text-green-200', label: 'Returned' }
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

  const isOverdue = (dueDate, status) => {
    if (status === 'returned') return false;
    return new Date(dueDate) < new Date();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-green border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading borrowed books...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Borrowed Books Management</h2>
          <p className="text-gray-400">Monitor and manage all borrowed books</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search by book title, author, or borrower..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
            >
              <option value="all">All Status</option>
              <option value="borrowed">Borrowed</option>
              <option value="overdue">Overdue</option>
              <option value="returned">Returned</option>
            </select>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-green">
              {borrowedBooks.filter(book => book.status !== 'returned').length}
            </div>
            <div className="text-sm text-gray-400">Currently Borrowed</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-red-400">
              {borrowedBooks.filter(book => book.status === 'overdue').length}
            </div>
            <div className="text-sm text-gray-400">Overdue Books</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-blue-400">
              {borrowedBooks.filter(book => book.status === 'returned').length}
            </div>
            <div className="text-sm text-gray-400">Returned Books</div>
          </div>
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-2xl font-bold text-yellow-400">
              ${borrowedBooks.reduce((sum, book) => sum + book.fineAmount, 0).toFixed(2)}
            </div>
            <div className="text-sm text-gray-400">Total Fines</div>
          </div>
        </div>

        {/* Books Table */}
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Book Details</th>
                <th>Borrower</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th>Fine</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBooks.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-8 text-gray-400">
                    No borrowed books found
                  </td>
                </tr>
              ) : (
                filteredBooks.map((book) => (
                  <tr key={book.id} className={isOverdue(book.dueDate, book.status) ? 'bg-red-900/20' : ''}>
                    <td>
                      <div>
                        <div className="font-medium text-white">{book.bookTitle}</div>
                        <div className="text-sm text-gray-400">by {book.bookAuthor}</div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div className="font-medium text-white">{book.borrowerName}</div>
                        <div className="text-sm text-gray-400">@{book.borrowerUsername}</div>
                      </div>
                    </td>
                    <td>{formatDate(book.borrowDate)}</td>
                    <td className={isOverdue(book.dueDate, book.status) ? 'text-red-400' : ''}>
                      {formatDate(book.dueDate)}
                    </td>
                    <td>{formatDate(book.returnDate)}</td>
                    <td>{getStatusBadge(book.status)}</td>
                    <td>
                      {book.fineAmount > 0 ? (
                        <span className="text-red-400">${book.fineAmount.toFixed(2)}</span>
                      ) : (
                        <span className="text-gray-400">$0.00</span>
                      )}
                    </td>
                    <td>
                      {book.status !== 'returned' && (
                        <button
                          onClick={() => handleReturnBook(book.id)}
                          className="btn btn-sm btn-outline"
                        >
                          Mark Returned
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BorrowedBooks;
import React, { useState } from 'react';

const AddBook = () => {
  const [bookData, setBookData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    publicationYear: '',
    description: '',
    totalCopies: 1,
    availableCopies: 1
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto-sync available copies with total copies
    if (name === 'totalCopies') {
      setBookData(prev => ({
        ...prev,
        availableCopies: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // TODO: Replace with actual API call
      // Simulate adding book
      const newBook = {
        id: Date.now(),
        ...bookData,
        addedDate: new Date().toISOString(),
        status: 'available'
      };

      console.log('Adding book:', newBook);
      
      // Simulate success
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setMessage('Book added successfully!');
      
      // Reset form
      setBookData({
        title: '',
        author: '',
        isbn: '',
        genre: '',
        publicationYear: '',
        description: '',
        totalCopies: 1,
        availableCopies: 1
      });

    } catch (error) {
      setMessage('Error adding book. Please try again.');
    }

    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Add New Book</h2>
          <p className="text-gray-400">Fill in the details to add a new book to the library</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {message && (
            <div className={`p-3 rounded-md ${
              message.includes('Error') 
                ? 'bg-red-900 border border-red-700 text-red-200' 
                : 'bg-green-900 border border-green-700 text-green-200'
            }`}>
              <p className="text-sm">{message}</p>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label htmlFor="title" className="form-label">
                Book Title *
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={bookData.title}
                onChange={handleChange}
                placeholder="Enter book title"
                className="form-input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="author" className="form-label">
                Author *
              </label>
              <input
                type="text"
                id="author"
                name="author"
                value={bookData.author}
                onChange={handleChange}
                placeholder="Enter author name"
                className="form-input"
                required
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="isbn" className="form-label">
                ISBN
              </label>
              <input
                type="text"
                id="isbn"
                name="isbn"
                value={bookData.isbn}
                onChange={handleChange}
                placeholder="Enter ISBN"
                className="form-input"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="genre" className="form-label">
                Genre
              </label>
              <select
                id="genre"
                name="genre"
                value={bookData.genre}
                onChange={handleChange}
                className="form-input"
                disabled={isLoading}
              >
                <option value="">Select a genre</option>
                <option value="Fiction">Fiction</option>
                <option value="Non-Fiction">Non-Fiction</option>
                <option value="Science">Science</option>
                <option value="Technology">Technology</option>
                <option value="History">History</option>
                <option value="Biography">Biography</option>
                <option value="Mystery">Mystery</option>
                <option value="Romance">Romance</option>
                <option value="Fantasy">Fantasy</option>
                <option value="Thriller">Thriller</option>
                <option value="Educational">Educational</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="publicationYear" className="form-label">
                Publication Year
              </label>
              <input
                type="number"
                id="publicationYear"
                name="publicationYear"
                value={bookData.publicationYear}
                onChange={handleChange}
                placeholder="e.g., 2023"
                min="1800"
                max={new Date().getFullYear()}
                className="form-input"
                disabled={isLoading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="totalCopies" className="form-label">
                Total Copies *
              </label>
              <input
                type="number"
                id="totalCopies"
                name="totalCopies"
                value={bookData.totalCopies}
                onChange={handleChange}
                min="1"
                className="form-input"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              value={bookData.description}
              onChange={handleChange}
              placeholder="Enter book description"
              rows="4"
              className="form-input"
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary"
            >
              {isLoading ? 'Adding Book...' : 'Add Book'}
            </button>
            
            <button
              type="button"
              onClick={() => setBookData({
                title: '',
                author: '',
                isbn: '',
                genre: '',
                publicationYear: '',
                description: '',
                totalCopies: 1,
                availableCopies: 1
              })}
              className="btn btn-secondary"
              disabled={isLoading}
            >
              Clear Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBook;
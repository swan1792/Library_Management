// import React, { useState } from 'react';

// // Books Component
// const Books = () => {
//   // Placeholder data for books
//   const [books, setBooks] = useState([
//     { id: 1, title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', isbn: '978-0345391803', genre: 'Science Fiction', available: true },
//     { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0141439518', genre: 'Classic', available: false },
//     { id: 3, title: '1984', author: 'George Orwell', isbn: '978-0451524935', genre: 'Dystopian', available: true },
//     { id: 4, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', genre: 'Fiction', available: true },
//     { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0316769174', genre: 'Fiction', available: false },
//     { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '978-0345339683', genre: 'Fantasy', available: true },
//     { id: 7, title: 'Dune', author: 'Frank Herbert', isbn: '978-0441013593', genre: 'Science Fiction', available: true },
//     { id: 8, title: 'Moby Dick', author: 'Herman Melville', isbn: '978-0142437247', genre: 'Adventure', available: true },
//     { id: 9, title: 'War and Peace', author: 'Leo Tolstoy', isbn: '978-1400079988', genre: 'Historical Fiction', available: false },
//     { id: 10, title: 'The Odyssey', author: 'Homer', isbn: '978-0140268867', genre: 'Epic Poetry', available: true },
//   ]);

//   const [searchTerm, setSearchTerm] = useState('');
//   const [filterGenre, setFilterGenre] = useState('All');

//   // Filtered books based on search term and genre
//   const filteredBooks = books.filter(book => {
//     const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       book.isbn.includes(searchTerm);
//     const matchesGenre = filterGenre === 'All' || book.genre === filterGenre;
//     return matchesSearch && matchesGenre;
//   });

//   // Unique genres for the filter dropdown
//   const genres = ['All', ...new Set(books.map(book => book.genre))];

//   // Handle adding a new book (placeholder for now)
//   const handleAddBook = () => {
//     alert('Add New Book functionality would go here!');
//     // In a real app, this would open a modal or navigate to a form
//   };

//   // Handle editing a book (placeholder for now)
//   const handleEditBook = (bookId) => {
//     alert(`Edit Book with ID: ${bookId} functionality would go here!`);
//     // In a real app, this would open a modal pre-filled with book data
//   };

//   // Handle deleting a book (placeholder for now)
//   const handleDeleteBook = (bookId) => {
//     if (confirm(`Are you sure you want to delete book with ID: ${bookId}?`)) {
//       setBooks(books.filter(book => book.id !== bookId));
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//       <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Books Management 📚</h1>

//       {/* Controls Section: Search, Filter, Add Book */}
//       <section className="mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
//         <input
//           type="text"
//           placeholder="Search by title, author, or ISBN..."
//           className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow w-full sm:w-auto"
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//         />
//         <select
//           className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
//           value={filterGenre}
//           onChange={(e) => setFilterGenre(e.target.value)}
//         >
//           {genres.map((genre) => (
//             <option key={genre} value={genre}>
//               {genre}
//             </option>
//           ))}
//         </select>
//         <button
//           onClick={handleAddBook}
//           className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
//                      focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
//         >
//           ➕ Add New Book
//         </button>
//       </section>

//       {/* Books List Table */}
//       <section>
//         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
//           {filteredBooks.length > 0 ? (
//             <table className="min-w-full divide-y divide-gray-200">
//               <thead className="bg-gray-50">
//                 <tr>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
//                     Title
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Author
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     ISBN
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                     Genre
//                   </th>
//                   <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
//                     Status
//                   </th>
//                   <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="bg-white divide-y divide-gray-200">
//                 {filteredBooks.map((book) => (
//                   <tr key={book.id} className="hover:bg-gray-50 transition-colors duration-150">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                       {book.title}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                       {book.author}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                       {book.isbn}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                       {book.genre}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm">
//                       <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${book.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//                         }`}>
//                         {book.available ? 'Available' : 'Borrowed'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
//                       <button
//                         onClick={() => handleEditBook(book.id)}
//                         className="text-blue-600 hover:text-blue-900 mr-4 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-1"
//                         title="Edit Book"
//                       >
//                         ✏️
//                       </button>
//                       <button
//                         onClick={() => handleDeleteBook(book.id)}
//                         className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
//                         title="Delete Book"
//                       >
//                         🗑️
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           ) : (
//             <p className="text-center text-gray-600 py-8">No books found matching your criteria.</p>
//           )}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Books;

//Reponsive

import React, { useState } from 'react';

// Books Component
const Books = () => {
  // Placeholder data for books
  const [books, setBooks] = useState([
    { id: 1, title: 'The Hitchhiker\'s Guide to the Galaxy', author: 'Douglas Adams', isbn: '978-0345391803', genre: 'Science Fiction', available: true },
    { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', isbn: '978-0141439518', genre: 'Classic', available: false },
    { id: 3, title: '1984', author: 'George Orwell', isbn: '978-0451524935', genre: 'Dystopian', available: true },
    { id: 4, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '978-0061120084', genre: 'Fiction', available: true },
    { id: 5, title: 'The Catcher in the Rye', author: 'J.D. Salinger', isbn: '978-0316769174', genre: 'Fiction', available: false },
    { id: 6, title: 'The Hobbit', author: 'J.R.R. Tolkien', isbn: '978-0345339683', genre: 'Fantasy', available: true },
    { id: 7, title: 'Dune', author: 'Frank Herbert', isbn: '978-0441013593', genre: 'Science Fiction', available: true },
    { id: 8, title: 'Moby Dick', author: 'Herman Melville', isbn: '978-0142437247', genre: 'Adventure', available: true },
    { id: 9, title: 'War and Peace', author: 'Leo Tolstoy', isbn: '978-1400079988', genre: 'Historical Fiction', available: false },
    { id: 10, title: 'The Odyssey', author: 'Homer', isbn: '978-0140268867', genre: 'Epic Poetry', available: true },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('All');

  // Filtered books based on search term and genre
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          book.isbn.includes(searchTerm);
    const matchesGenre = filterGenre === 'All' || book.genre === filterGenre;
    return matchesSearch && matchesGenre;
  });

  // Unique genres for the filter dropdown
  const genres = ['All', ...new Set(books.map(book => book.genre))];

  // Handle adding a new book (placeholder for now)
  const handleAddBook = () => {
    // In a real app, this would open a modal or navigate to a form
    // For now, we'll use a simple alert
    const newBookTitle = prompt('Enter new book title:');
    if (newBookTitle) {
      const newId = Math.max(...books.map(b => b.id)) + 1;
      const newBook = {
        id: newId,
        title: newBookTitle,
        author: 'Unknown', // Default
        isbn: `ISBN${newId}`, // Default
        genre: 'Fiction', // Default
        available: true
      };
      setBooks([...books, newBook]);
      alert(`${newBookTitle} added successfully!`);
    }
  };

  // Handle editing a book (placeholder for now)
  const handleEditBook = (bookId) => {
    alert(`Edit Book with ID: ${bookId} functionality would go here!`);
    // In a real app, this would open a modal pre-filled with book data
  };

  // Handle deleting a book (placeholder for now)
  const handleDeleteBook = (bookId) => {
    if (confirm(`Are you sure you want to delete book with ID: ${bookId}?`)) {
      setBooks(books.filter(book => book.id !== bookId));
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Books Management 📚</h1>

      {/* Controls Section: Search, Filter, Add Book */}
      <section className="mb-6 sm:mb-8 bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Search by title, author, or ISBN..."
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:flex-grow sm:w-auto"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
          value={filterGenre}
          onChange={(e) => setFilterGenre(e.target.value)}
        >
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        <button
          onClick={handleAddBook}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
                     focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
        >
          ➕ Add New Book
        </button>
      </section>

      {/* Books List Table */}
      <section>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
          {filteredBooks.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
                    Title
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Author
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ISBN
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Genre
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBooks.map((book) => (
                  <tr key={book.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {book.title}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {book.author}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {book.isbn}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {book.genre}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        book.available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {book.available ? 'Available' : 'Borrowed'}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-center text-sm font-medium">
                      <button
                        onClick={() => handleEditBook(book.id)}
                        className="text-blue-600 hover:text-blue-900 mr-2 sm:mr-4 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-1"
                        title="Edit Book"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteBook(book.id)}
                        className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
                        title="Delete Book"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-600 py-8">No books found matching your criteria.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Books;

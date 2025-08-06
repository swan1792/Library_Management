// import React, { useState } from 'react';

// // Borrowings Component
// const Borrowings = () => {
//     // Placeholder data for borrowings
//     const [borrowings, setBorrowings] = useState([
//         { id: 1, bookTitle: 'The Great Gatsby', memberName: 'Alice Johnson', borrowDate: '2024-07-25', dueDate: '2024-08-08', returnDate: null, status: 'Current' },
//         { id: 2, bookTitle: '1984', memberName: 'Bob Williams', borrowDate: '2024-07-10', dueDate: '2024-07-24', returnDate: null, status: 'Overdue' },
//         { id: 3, bookTitle: 'To Kill a Mockingbird', memberName: 'Charlie Brown', borrowDate: '2024-07-20', dueDate: '2024-08-03', returnDate: null, status: 'Current' },
//         { id: 4, bookTitle: 'Pride and Prejudice', memberName: 'Diana Prince', borrowDate: '2024-07-01', dueDate: '2024-07-15', returnDate: '2024-07-14', status: 'Returned' },
//         { id: 5, bookTitle: 'The Catcher in the Rye', memberName: 'Eve Adams', borrowDate: '2024-07-22', dueDate: '2024-08-05', returnDate: null, status: 'Current' },
//         { id: 6, bookTitle: 'The Hobbit', memberName: 'Frank White', borrowDate: '2024-06-15', dueDate: '2024-06-29', returnDate: '2024-06-28', status: 'Returned' },
//         { id: 7, bookTitle: 'Dune', memberName: 'Grace Lee', borrowDate: '2024-07-28', dueDate: '2024-08-11', returnDate: null, status: 'Current' },
//         { id: 8, bookTitle: 'Moby Dick', memberName: 'Henry Green', borrowDate: '2024-07-05', dueDate: '2024-07-19', returnDate: null, status: 'Overdue' },
//     ]);

//     const [searchTerm, setSearchTerm] = useState('');
//     const [filterType, setFilterType] = useState('Current'); // 'Current', 'Overdue', 'Returned', 'All'
//     const [showBorrowModal, setShowBorrowModal] = useState(false);
//     const [showReturnConfirmModal, setShowReturnConfirmModal] = useState(false);
//     const [selectedBorrowingId, setSelectedBorrowingId] = useState(null);

//     // Placeholder for available books and members for the borrow form
//     const availableBooks = [
//         { id: 101, title: 'The Martian' },
//         { id: 102, title: 'Project Hail Mary' },
//         { id: 103, title: 'Dune Messiah' },
//     ];
//     const availableMembers = [
//         { id: 201, name: 'John Doe' },
//         { id: 202, name: 'Jane Smith' },
//         { id: 203, name: 'Peter Jones' },
//     ];

//     const [newBorrowData, setNewBorrowData] = useState({
//         bookId: '',
//         memberId: '',
//         borrowDate: new Date().toISOString().split('T')[0], // Default to today
//         dueDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0], // Default to 14 days from now
//     });

//     // Filtered borrowings based on search term and filter type
//     const filteredBorrowings = borrowings.filter(borrowing => {
//         const matchesSearch = borrowing.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             borrowing.memberName.toLowerCase().includes(searchTerm.toLowerCase());
//         const matchesFilter = filterType === 'All' || borrowing.status === filterType;
//         return matchesSearch && matchesFilter;
//     });

//     // Handle borrowing a new book
//     const handleBorrowBook = () => {
//         // In a real app, you'd validate input and send to API
//         if (!newBorrowData.bookId || !newBorrowData.memberId) {
//             alert('Please select both a book and a member.');
//             return;
//         }

//         const selectedBook = availableBooks.find(book => book.id === parseInt(newBorrowData.bookId));
//         const selectedMember = availableMembers.find(member => member.id === parseInt(newBorrowData.memberId));

//         if (!selectedBook || !selectedMember) {
//             alert('Invalid book or member selected.');
//             return;
//         }

//         const newId = Math.max(...borrowings.map(b => b.id)) + 1;
//         const newRecord = {
//             id: newId,
//             bookTitle: selectedBook.title,
//             memberName: selectedMember.name,
//             borrowDate: newBorrowData.borrowDate,
//             dueDate: newBorrowData.dueDate,
//             returnDate: null,
//             status: 'Current',
//         };
//         setBorrowings([...borrowings, newRecord]);
//         setShowBorrowModal(false); // Close modal
//         setNewBorrowData({ // Reset form
//             bookId: '',
//             memberId: '',
//             borrowDate: new Date().toISOString().split('T')[0],
//             dueDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0],
//         });
//     };

//     // Handle returning a book
//     const handleReturnBook = (id) => {
//         setSelectedBorrowingId(id);
//         setShowReturnConfirmModal(true);
//     };

//     const confirmReturn = () => {
//         setBorrowings(borrowings.map(borrow =>
//             borrow.id === selectedBorrowingId
//                 ? { ...borrow, returnDate: new Date().toISOString().split('T')[0], status: 'Returned' }
//                 : borrow
//         ));
//         setShowReturnConfirmModal(false);
//         setSelectedBorrowingId(null);
//     };

//     const cancelReturn = () => {
//         setShowReturnConfirmModal(false);
//         setSelectedBorrowingId(null);
//     };

//     return (
//         <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//             <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Borrowings Management 📖</h1>

//             {/* Controls Section: Search, Filters, Borrow Book Button */}
//             <section className="mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
//                 <input
//                     type="text"
//                     placeholder="Search by book or member..."
//                     className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow w-full sm:w-auto"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <select
//                     className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
//                     value={filterType}
//                     onChange={(e) => setFilterType(e.target.value)}
//                 >
//                     <option value="Current">Current Borrowings</option>
//                     <option value="Overdue">Overdue</option>
//                     <option value="Returned">Returned</option>
//                     <option value="All">All Borrowings</option>
//                 </select>
//                 <button
//                     onClick={() => setShowBorrowModal(true)}
//                     className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
//                      focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
//                 >
//                     ➕ Borrow New Book
//                 </button>
//             </section>

//             {/* Borrowings List Table */}
//             <section>
//                 <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
//                     {filteredBorrowings.length > 0 ? (
//                         <table className="min-w-full divide-y divide-gray-200">
//                             <thead className="bg-gray-50">
//                                 <tr>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
//                                         Book Title
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Member Name
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Borrow Date
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Due Date
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Return Date
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
//                                         Status
//                                     </th>
//                                     <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
//                                         Actions
//                                     </th>
//                                 </tr>
//                             </thead>
//                             <tbody className="bg-white divide-y divide-gray-200">
//                                 {filteredBorrowings.map((borrow) => (
//                                     <tr key={borrow.id} className="hover:bg-gray-50 transition-colors duration-150">
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                                             {borrow.bookTitle}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {borrow.memberName}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {borrow.borrowDate}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {borrow.dueDate}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {borrow.returnDate || 'N/A'}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm">
//                                             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${borrow.status === 'Current' ? 'bg-blue-100 text-blue-800' :
//                                                     borrow.status === 'Overdue' ? 'bg-red-100 text-red-800' :
//                                                         'bg-green-100 text-green-800'
//                                                 }`}>
//                                                 {borrow.status}
//                                             </span>
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
//                                             {borrow.status === 'Current' || borrow.status === 'Overdue' ? (
//                                                 <button
//                                                     onClick={() => handleReturnBook(borrow.id)}
//                                                     className="text-green-600 hover:text-green-900 focus:outline-none focus:ring-2 focus:ring-green-300 rounded-md p-1"
//                                                     title="Return Book"
//                                                 >
//                                                     ↩️ Return
//                                                 </button>
//                                             ) : (
//                                                 <span className="text-gray-400">N/A</span>
//                                             )}
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     ) : (
//                         <p className="text-center text-gray-600 py-8">No borrowings found matching your criteria.</p>
//                     )}
//                 </div>
//             </section>

//             {/* Borrow New Book Modal */}
//             {showBorrowModal && (
//                 <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
//                         <h2 className="text-2xl font-bold mb-6 text-gray-800">Borrow New Book</h2>
//                         <div className="mb-4">
//                             <label htmlFor="bookSelect" className="block text-gray-700 text-sm font-bold mb-2">
//                                 Select Book:
//                             </label>
//                             <select
//                                 id="bookSelect"
//                                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                 value={newBorrowData.bookId}
//                                 onChange={(e) => setNewBorrowData({ ...newBorrowData, bookId: e.target.value })}
//                             >
//                                 <option value="">-- Select a Book --</option>
//                                 {availableBooks.map(book => (
//                                     <option key={book.id} value={book.id}>{book.title}</option>
//                                 ))}
//                             </select>
//                         </div>
//                         <div className="mb-4">
//                             <label htmlFor="memberSelect" className="block text-gray-700 text-sm font-bold mb-2">
//                                 Select Member:
//                             </label>
//                             <select
//                                 id="memberSelect"
//                                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                 value={newBorrowData.memberId}
//                                 onChange={(e) => setNewBorrowData({ ...newBorrowData, memberId: e.target.value })}
//                             >
//                                 <option value="">-- Select a Member --</option>
//                                 {availableMembers.map(member => (
//                                     <option key={member.id} value={member.id}>{member.name}</option>
//                                 ))}
//                             </select>
//                         </div>
//                         <div className="mb-4">
//                             <label htmlFor="borrowDate" className="block text-gray-700 text-sm font-bold mb-2">
//                                 Borrow Date:
//                             </label>
//                             <input
//                                 type="date"
//                                 id="borrowDate"
//                                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                 value={newBorrowData.borrowDate}
//                                 onChange={(e) => setNewBorrowData({ ...newBorrowData, borrowDate: e.target.value })}
//                             />
//                         </div>
//                         <div className="mb-6">
//                             <label htmlFor="dueDate" className="block text-gray-700 text-sm font-bold mb-2">
//                                 Due Date:
//                             </label>
//                             <input
//                                 type="date"
//                                 id="dueDate"
//                                 className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                 value={newBorrowData.dueDate}
//                                 onChange={(e) => setNewBorrowData({ ...newBorrowData, dueDate: e.target.value })}
//                             />
//                         </div>
//                         <div className="flex justify-end gap-4">
//                             <button
//                                 onClick={() => setShowBorrowModal(false)}
//                                 className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-300"
//                             >
//                                 Cancel
//                             </button>
//                             <button
//                                 onClick={handleBorrowBook}
//                                 className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
//                             >
//                                 Borrow Book
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {/* Return Confirmation Modal */}
//             {showReturnConfirmModal && (
//                 <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
//                     <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-sm text-center">
//                         <h2 className="text-2xl font-bold mb-4 text-gray-800">Confirm Return</h2>
//                         <p className="text-gray-700 mb-6">Are you sure you want to mark this book as returned?</p>
//                         <div className="flex justify-center gap-4">
//                             <button
//                                 onClick={cancelReturn}
//                                 className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-300"
//                             >
//                                 Cancel
//                             </button>
//                             <button
//                                 onClick={confirmReturn}
//                                 className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300"
//                             >
//                                 Confirm Return
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Borrowings;

//Reponsive

import React, { useState } from 'react';

// Borrowings Component
const Borrowings = () => {
  // Placeholder data for borrowings
  const [borrowings, setBorrowings] = useState([
    { id: 1, bookTitle: 'The Great Gatsby', memberName: 'Alice Johnson', borrowDate: '2024-07-25', dueDate: '2024-08-08', returnDate: null, status: 'Current' },
    { id: 2, bookTitle: '1984', memberName: 'Bob Williams', borrowDate: '2024-07-10', dueDate: '2024-07-24', returnDate: null, status: 'Overdue' },
    { id: 3, bookTitle: 'To Kill a Mockingbird', memberName: 'Charlie Brown', borrowDate: '2024-07-20', dueDate: '2024-08-03', returnDate: null, status: 'Current' },
    { id: 4, bookTitle: 'Pride and Prejudice', memberName: 'Diana Prince', borrowDate: '2024-07-01', dueDate: '2024-07-15', returnDate: '2024-07-14', status: 'Returned' },
    { id: 5, bookTitle: 'The Catcher in the Rye', memberName: 'Eve Adams', borrowDate: '2024-07-22', dueDate: '2024-08-05', returnDate: null, status: 'Current' },
    { id: 6, bookTitle: 'The Hobbit', memberName: 'Frank White', borrowDate: '2024-06-15', dueDate: '2024-06-29', returnDate: '2024-06-28', status: 'Returned' },
    { id: 7, bookTitle: 'Dune', memberName: 'Grace Lee', borrowDate: '2024-07-28', dueDate: '2024-08-11', returnDate: null, status: 'Current' },
    { id: 8, bookTitle: 'Moby Dick', memberName: 'Henry Green', borrowDate: '2024-07-05', dueDate: '2024-07-19', returnDate: null, status: 'Overdue' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('Current'); // 'Current', 'Overdue', 'Returned', 'All'
  const [showBorrowModal, setShowBorrowModal] = useState(false);
  const [showReturnConfirmModal, setShowReturnConfirmModal] = useState(false);
  const [selectedBorrowingId, setSelectedBorrowingId] = useState(null);

  // Placeholder for available books and members for the borrow form
  const availableBooks = [
    { id: 101, title: 'The Martian' },
    { id: 102, title: 'Project Hail Mary' },
    { id: 103, title: 'Dune Messiah' },
  ];
  const availableMembers = [
    { id: 201, name: 'John Doe' },
    { id: 202, name: 'Jane Smith' },
    { id: 203, name: 'Peter Jones' },
  ];

  const [newBorrowData, setNewBorrowData] = useState({
    bookId: '',
    memberId: '',
    borrowDate: new Date().toISOString().split('T')[0], // Default to today
    dueDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0], // Default to 14 days from now
  });

  // Filtered borrowings based on search term and filter type
  const filteredBorrowings = borrowings.filter(borrowing => {
    const matchesSearch = borrowing.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          borrowing.memberName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || borrowing.status === filterType;
    return matchesSearch && matchesFilter;
  });

  // Handle borrowing a new book
  const handleBorrowBook = () => {
    // In a real app, you'd validate input and send to API
    if (!newBorrowData.bookId || !newBorrowData.memberId) {
      // Using a custom modal for alerts instead of window.alert
      // For this example, we'll use a simple console log
      console.error('Please select both a book and a member.');
      return;
    }

    const selectedBook = availableBooks.find(book => book.id === parseInt(newBorrowData.bookId));
    const selectedMember = availableMembers.find(member => member.id === parseInt(newBorrowData.memberId));

    if (!selectedBook || !selectedMember) {
      console.error('Invalid book or member selected.');
      return;
    }

    const newId = Math.max(...borrowings.map(b => b.id)) + 1;
    const newRecord = {
      id: newId,
      bookTitle: selectedBook.title,
      memberName: selectedMember.name,
      borrowDate: newBorrowData.borrowDate,
      dueDate: newBorrowData.dueDate,
      returnDate: null,
      status: 'Current',
    };
    setBorrowings([...borrowings, newRecord]);
    setShowBorrowModal(false); // Close modal
    setNewBorrowData({ // Reset form
      bookId: '',
      memberId: '',
      borrowDate: new Date().toISOString().split('T')[0],
      dueDate: new Date(new Date().setDate(new Date().getDate() + 14)).toISOString().split('T')[0],
    });
  };

  // Handle returning a book
  const handleReturnBook = (id) => {
    setSelectedBorrowingId(id);
    setShowReturnConfirmModal(true);
  };

  const confirmReturn = () => {
    setBorrowings(borrowings.map(borrow =>
      borrow.id === selectedBorrowingId
        ? { ...borrow, returnDate: new Date().toISOString().split('T')[0], status: 'Returned' }
        : borrow
    ));
    setShowReturnConfirmModal(false);
    setSelectedBorrowingId(null);
  };

  const cancelReturn = () => {
    setShowReturnConfirmModal(false);
    setSelectedBorrowingId(null);
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Borrowings Management 📖</h1>

      {/* Controls Section: Search, Filters, Borrow Book Button */}
      <section className="mb-6 sm:mb-8 bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Search by book or member..."
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:flex-grow sm:w-auto"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="Current">Current Borrowings</option>
          <option value="Overdue">Overdue</option>
          <option value="Returned">Returned</option>
          <option value="All">All Borrowings</option>
        </select>
        <button
          onClick={() => setShowBorrowModal(true)}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
                     focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
        >
          ➕ Borrow New Book
        </button>
      </section>

      {/* Borrowings List Table */}
      <section>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
          {filteredBorrowings.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
                    Book Title
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Member Name
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Borrow Date
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Return Date
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
                    Status
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tr-lg">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBorrowings.map((borrow) => (
                  <tr key={borrow.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {borrow.bookTitle}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {borrow.memberName}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {borrow.borrowDate}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {borrow.dueDate}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {borrow.returnDate || 'N/A'}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        borrow.status === 'Current' ? 'bg-blue-100 text-blue-800' :
                        borrow.status === 'Overdue' ? 'bg-red-100 text-red-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {borrow.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-center text-sm font-medium">
                      {borrow.status === 'Current' || borrow.status === 'Overdue' ? (
                        <button
                          onClick={() => handleReturnBook(borrow.id)}
                          className="text-green-600 hover:text-green-900 focus:outline-none focus:ring-2 focus:ring-green-300 rounded-md p-1"
                          title="Return Book"
                        >
                          ↩️ Return
                        </button>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-600 py-8">No borrowings found matching your criteria.</p>
          )}
        </div>
      </section>

      {/* Borrow New Book Modal */}
      {showBorrowModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl w-full max-w-sm sm:max-w-md">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-gray-800">Borrow New Book</h2>
            <div className="mb-4">
              <label htmlFor="bookSelect" className="block text-gray-700 text-sm font-bold mb-2">
                Select Book:
              </label>
              <select
                id="bookSelect"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={newBorrowData.bookId}
                onChange={(e) => setNewBorrowData({ ...newBorrowData, bookId: e.target.value })}
              >
                <option value="">-- Select a Book --</option>
                {availableBooks.map(book => (
                  <option key={book.id} value={book.id}>{book.title}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="memberSelect" className="block text-gray-700 text-sm font-bold mb-2">
                Select Member:
              </label>
              <select
                id="memberSelect"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={newBorrowData.memberId}
                onChange={(e) => setNewBorrowData({ ...newBorrowData, memberId: e.target.value })}
              >
                <option value="">-- Select a Member --</option>
                {availableMembers.map(member => (
                  <option key={member.id} value={member.id}>{member.name}</option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label htmlFor="borrowDate" className="block text-gray-700 text-sm font-bold mb-2">
                Borrow Date:
              </label>
              <input
                type="date"
                id="borrowDate"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={newBorrowData.borrowDate}
                onChange={(e) => setNewBorrowData({ ...newBorrowData, borrowDate: e.target.value })}
              />
            </div>
            <div className="mb-6">
              <label htmlFor="dueDate" className="block text-gray-700 text-sm font-bold mb-2">
                Due Date:
              </label>
              <input
                type="date"
                id="dueDate"
                className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                value={newBorrowData.dueDate}
                onChange={(e) => setNewBorrowData({ ...newBorrowData, dueDate: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-3 sm:gap-4">
              <button
                onClick={() => setShowBorrowModal(false)}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                onClick={handleBorrowBook}
                className="bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors duration-300"
              >
                Borrow Book
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Return Confirmation Modal */}
      {showReturnConfirmModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-xl w-full max-w-xs sm:max-w-sm text-center">
            <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800">Confirm Return</h2>
            <p className="text-gray-700 mb-6">Are you sure you want to mark this book as returned?</p>
            <div className="flex justify-center gap-3 sm:gap-4">
              <button
                onClick={cancelReturn}
                className="bg-gray-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors duration-300"
              >
                Cancel
              </button>
              <button
                onClick={confirmReturn}
                className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors duration-300"
              >
                Confirm Return
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Borrowings;


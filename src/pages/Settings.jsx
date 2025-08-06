// import React, { useState } from 'react';

// // Settings Component
// const Settings = () => {
//     const [activeTab, setActiveTab] = useState('userManagement'); // 'userManagement', 'genreManagement', 'borrowingRules'

//     // Placeholder data for User Management
//     const [users, setUsers] = useState([
//         { id: 1, username: 'admin', role: 'Administrator', email: 'admin@library.com' },
//         { id: 2, username: 'librarian1', role: 'Librarian', email: 'librarian1@library.com' },
//         { id: 3, username: 'librarian2', role: 'Librarian', email: 'librarian2@library.com' },
//     ]);

//     // Placeholder data for Genre Management
//     const [genres, setGenres] = useState([
//         'Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Thriller',
//         'Romance', 'Biography', 'History', 'Science', 'Dystopian', 'Classic'
//     ]);
//     const [newGenre, setNewGenre] = useState('');

//     // Placeholder data for Borrowing Rules
//     const [borrowingRules, setBorrowingRules] = useState({
//         maxBooksPerMember: 5,
//         defaultBorrowPeriodDays: 14,
//         overdueFinePerDay: 0.50, // in currency units
//     });

//     // --- User Management Handlers ---
//     const handleAddUser = () => {
//         const username = prompt('Enter new username:');
//         const email = prompt('Enter new user email:');
//         const role = prompt('Enter new user role (Administrator/Librarian):');
//         if (username && email && role) {
//             const newId = Math.max(...users.map(u => u.id)) + 1;
//             setUsers([...users, { id: newId, username, email, role }]);
//             alert('User added successfully!');
//         }
//     };

//     const handleDeleteUser = (id) => {
//         if (confirm('Are you sure you want to delete this user?')) {
//             setUsers(users.filter(user => user.id !== id));
//             alert('User deleted successfully!');
//         }
//     };

//     // --- Genre Management Handlers ---
//     const handleAddGenre = () => {
//         if (newGenre.trim() && !genres.includes(newGenre.trim())) {
//             setGenres([...genres, newGenre.trim()]);
//             setNewGenre('');
//             alert('Genre added successfully!');
//         } else if (genres.includes(newGenre.trim())) {
//             alert('Genre already exists!');
//         } else {
//             alert('Please enter a genre name.');
//         }
//     };

//     const handleDeleteGenre = (genreToDelete) => {
//         if (confirm(`Are you sure you want to delete the genre "${genreToDelete}"?`)) {
//             setGenres(genres.filter(genre => genre !== genreToDelete));
//             alert('Genre deleted successfully!');
//         }
//     };

//     // --- Borrowing Rules Handlers ---
//     const handleRuleChange = (e) => {
//         const { name, value, type } = e.target;
//         setBorrowingRules(prevRules => ({
//             ...prevRules,
//             [name]: type === 'number' ? parseFloat(value) : value,
//         }));
//     };

//     const handleSaveRules = () => {
//         // In a real application, you would send this data to your backend API
//         alert('Borrowing rules saved successfully!');
//         console.log('Saved Borrowing Rules:', borrowingRules);
//     };

//     const renderContent = () => {
//         switch (activeTab) {
//             case 'userManagement':
//                 return (
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                         <h2 className="text-2xl font-semibold text-gray-700 mb-6">User Management</h2>
//                         <button
//                             onClick={handleAddUser}
//                             className="bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 mb-6"
//                         >
//                             ➕ Add New User
//                         </button>
//                         <div className="overflow-x-auto">
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                     <tr>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//                                         <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//                                     </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                     {users.map((user) => (
//                                         <tr key={user.id} className="hover:bg-gray-50">
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.username}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.role}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.email}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
//                                                 <button
//                                                     onClick={() => handleDeleteUser(user.id)}
//                                                     className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
//                                                     title="Delete User"
//                                                 >
//                                                     🗑️ Delete
//                                                 </button>
//                                             </td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                 );
//             case 'genreManagement':
//                 return (
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                         <h2 className="text-2xl font-semibold text-gray-700 mb-6">Genre Management</h2>
//                         <div className="flex gap-4 mb-6">
//                             <input
//                                 type="text"
//                                 placeholder="Add new genre"
//                                 className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow"
//                                 value={newGenre}
//                                 onChange={(e) => setNewGenre(e.target.value)}
//                             />
//                             <button
//                                 onClick={handleAddGenre}
//                                 className="bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300"
//                             >
//                                 Add Genre
//                             </button>
//                         </div>
//                         <div className="flex flex-wrap gap-3">
//                             {genres.map((genre, index) => (
//                                 <span key={index} className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
//                                     {genre}
//                                     <button
//                                         onClick={() => handleDeleteGenre(genre)}
//                                         className="text-blue-600 hover:text-blue-900 ml-1 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-full"
//                                         title="Remove Genre"
//                                     >
//                                         &times;
//                                     </button>
//                                 </span>
//                             ))}
//                         </div>
//                     </div>
//                 );
//             case 'borrowingRules':
//                 return (
//                     <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                         <h2 className="text-2xl font-semibold text-gray-700 mb-6">Borrowing Rules</h2>
//                         <div className="space-y-4">
//                             <div>
//                                 <label htmlFor="maxBooks" className="block text-gray-700 text-sm font-bold mb-2">
//                                     Maximum Books Per Member:
//                                 </label>
//                                 <input
//                                     type="number"
//                                     id="maxBooks"
//                                     name="maxBooksPerMember"
//                                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                     value={borrowingRules.maxBooksPerMember}
//                                     onChange={handleRuleChange}
//                                     min="1"
//                                 />
//                             </div>
//                             <div>
//                                 <label htmlFor="borrowPeriod" className="block text-gray-700 text-sm font-bold mb-2">
//                                     Default Borrow Period (Days):
//                                 </label>
//                                 <input
//                                     type="number"
//                                     id="borrowPeriod"
//                                     name="defaultBorrowPeriodDays"
//                                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                     value={borrowingRules.defaultBorrowPeriodDays}
//                                     onChange={handleRuleChange}
//                                     min="1"
//                                 />
//                             </div>
//                             <div>
//                                 <label htmlFor="overdueFine" className="block text-gray-700 text-sm font-bold mb-2">
//                                     Overdue Fine Per Day ($):
//                                 </label>
//                                 <input
//                                     type="number"
//                                     id="overdueFine"
//                                     name="overdueFinePerDay"
//                                     className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
//                                     value={borrowingRules.overdueFinePerDay}
//                                     onChange={handleRuleChange}
//                                     step="0.01"
//                                     min="0"
//                                 />
//                             </div>
//                         </div>
//                         <button
//                             onClick={handleSaveRules}
//                             className="mt-8 bg-green-600 text-white py-2 px-6 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300
//                          focus:outline-none focus:ring-2 focus:ring-green-300"
//                         >
//                             Save Rules
//                         </button>
//                     </div>
//                 );
//             default:
//                 return <p className="text-center text-gray-600 py-8">Select a settings category.</p>;
//         }
//     };

//     return (
//         <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//             <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Library Settings ⚙️</h1>

//             {/* Settings Navigation Tabs */}
//             <div className="mb-8 flex justify-center bg-white p-2 rounded-xl shadow-md border border-gray-200">
//                 <button
//                     onClick={() => setActiveTab('userManagement')}
//                     className={`py-3 px-6 rounded-lg font-medium transition-all duration-300 ${activeTab === 'userManagement' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
//                         }`}
//                 >
//                     User Management
//                 </button>
//                 <button
//                     onClick={() => setActiveTab('genreManagement')}
//                     className={`py-3 px-6 rounded-lg font-medium transition-all duration-300 ml-2 ${activeTab === 'genreManagement' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
//                         }`}
//                 >
//                     Genre Management
//                 </button>
//                 <button
//                     onClick={() => setActiveTab('borrowingRules')}
//                     className={`py-3 px-6 rounded-lg font-medium transition-all duration-300 ml-2 ${activeTab === 'borrowingRules' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
//                         }`}
//                 >
//                     Borrowing Rules
//                 </button>
//             </div>

//             {/* Settings Content Area */}
//             <section>
//                 {renderContent()}
//             </section>
//         </div>
//     );
// };

// export default Settings;


//Settings

import React, { useState } from 'react';

// Settings Component
const Settings = () => {
    const [activeTab, setActiveTab] = useState('userManagement'); // 'userManagement', 'genreManagement', 'borrowingRules'

    // Placeholder data for User Management
    const [users, setUsers] = useState([
        { id: 1, username: 'admin', role: 'Administrator', email: 'admin@library.com' },
        { id: 2, username: 'librarian1', role: 'Librarian', email: 'librarian1@library.com' },
        { id: 3, username: 'librarian2', role: 'Librarian', email: 'librarian2@library.com' },
    ]);

    // Placeholder data for Genre Management
    const [genres, setGenres] = useState([
        'Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Thriller',
        'Romance', 'Biography', 'History', 'Science', 'Dystopian', 'Classic'
    ]);
    const [newGenre, setNewGenre] = useState('');

    // Placeholder data for Borrowing Rules
    const [borrowingRules, setBorrowingRules] = useState({
        maxBooksPerMember: 5,
        defaultBorrowPeriodDays: 14,
        overdueFinePerDay: 0.50, // in currency units
    });

    // --- User Management Handlers ---
    const handleAddUser = () => {
        // Using simple prompts for demonstration, replace with custom modals in production
        const username = prompt('Enter new username:');
        const email = prompt('Enter new user email:');
        const role = prompt('Enter new user role (Administrator/Librarian):');
        if (username && email && role) {
            const newId = Math.max(...users.map(u => u.id)) + 1;
            setUsers([...users, { id: newId, username, email, role }]);
            alert('User added successfully!');
        }
    };

    const handleDeleteUser = (id) => {
        if (confirm('Are you sure you want to delete this user?')) {
            setUsers(users.filter(user => user.id !== id));
            alert('User deleted successfully!');
        }
    };

    // --- Genre Management Handlers ---
    const handleAddGenre = () => {
        if (newGenre.trim() && !genres.includes(newGenre.trim())) {
            setGenres([...genres, newGenre.trim()]);
            setNewGenre('');
            alert('Genre added successfully!');
        } else if (genres.includes(newGenre.trim())) {
            alert('Genre already exists!');
        } else {
            alert('Please enter a genre name.');
        }
    };

    const handleDeleteGenre = (genreToDelete) => {
        if (confirm(`Are you sure you want to delete the genre "${genreToDelete}"?`)) {
            setGenres(genres.filter(genre => genre !== genreToDelete));
            alert('Genre deleted successfully!');
        }
    };

    // --- Borrowing Rules Handlers ---
    const handleRuleChange = (e) => {
        const { name, value, type } = e.target;
        setBorrowingRules(prevRules => ({
            ...prevRules,
            [name]: type === 'number' ? parseFloat(value) : value,
        }));
    };

    const handleSaveRules = () => {
        // In a real application, you would send this data to your backend API
        alert('Borrowing rules saved successfully!');
        console.log('Saved Borrowing Rules:', borrowingRules);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'userManagement':
                return (
                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6">User Management</h2>
                        <button
                            onClick={handleAddUser}
                            className="bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 mb-4 sm:mb-6"
                        >
                            ➕ Add New User
                        </button>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                                        <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                                        <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                                        <th className="px-4 py-2 sm:px-6 sm:py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {users.map((user) => (
                                        <tr key={user.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.username}</td>
                                            <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">{user.role}</td>
                                            <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">{user.email}</td>
                                            <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-center text-sm font-medium">
                                                <button
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
                                                    title="Delete User"
                                                >
                                                    🗑️ Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                );
            case 'genreManagement':
                return (
                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6">Genre Management</h2>
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
                            <input
                                type="text"
                                placeholder="Add new genre"
                                className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:flex-grow"
                                value={newGenre}
                                onChange={(e) => setNewGenre(e.target.value)}
                            />
                            <button
                                onClick={handleAddGenre}
                                className="bg-blue-600 text-white py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300 w-full sm:w-auto"
                            >
                                Add Genre
                            </button>
                        </div>
                        <div className="flex flex-wrap gap-2 sm:gap-3">
                            {genres.map((genre, index) => (
                                <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 sm:px-4 sm:py-2 rounded-full flex items-center gap-1 sm:gap-2 text-sm font-medium">
                                    {genre}
                                    <button
                                        onClick={() => handleDeleteGenre(genre)}
                                        className="text-blue-600 hover:text-blue-900 ml-1 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-full"
                                        title="Remove Genre"
                                    >
                                        &times;
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>
                );
            case 'borrowingRules':
                return (
                    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
                        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6">Borrowing Rules</h2>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="maxBooks" className="block text-gray-700 text-sm font-bold mb-2">
                                    Maximum Books Per Member:
                                </label>
                                <input
                                    type="number"
                                    id="maxBooks"
                                    name="maxBooksPerMember"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    value={borrowingRules.maxBooksPerMember}
                                    onChange={handleRuleChange}
                                    min="1"
                                />
                            </div>
                            <div>
                                <label htmlFor="borrowPeriod" className="block text-gray-700 text-sm font-bold mb-2">
                                    Default Borrow Period (Days):
                                </label>
                                <input
                                    type="number"
                                    id="borrowPeriod"
                                    name="defaultBorrowPeriodDays"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    value={borrowingRules.defaultBorrowPeriodDays}
                                    onChange={handleRuleChange}
                                    min="1"
                                />
                            </div>
                            <div>
                                <label htmlFor="overdueFine" className="block text-gray-700 text-sm font-bold mb-2">
                                    Overdue Fine Per Day ($):
                                </label>
                                <input
                                    type="number"
                                    id="overdueFine"
                                    name="overdueFinePerDay"
                                    className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                                    value={borrowingRules.overdueFinePerDay}
                                    onChange={handleRuleChange}
                                    step="0.01"
                                    min="0"
                                />
                            </div>
                        </div>
                        <button
                            onClick={handleSaveRules}
                            className="mt-6 sm:mt-8 bg-green-600 text-white py-2 px-6 rounded-lg shadow-md hover:bg-green-700 transition-colors duration-300
                         focus:outline-none focus:ring-2 focus:ring-green-300"
                        >
                            Save Rules
                        </button>
                    </div>
                );
            default:
                return <p className="text-center text-gray-600 py-8">Select a settings category.</p>;
        }
    };

    return (
        <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Library Settings ⚙️</h1>

            {/* Settings Navigation Tabs */}
            <div className="mb-6 sm:mb-8 flex flex-wrap justify-center bg-white p-2 rounded-xl shadow-md border border-gray-200">
                <button
                    onClick={() => setActiveTab('userManagement')}
                    className={`py-2 px-4 sm:py-3 sm:px-6 rounded-lg font-medium transition-all duration-300 text-sm sm:text-base ${activeTab === 'userManagement' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                >
                    User Management
                </button>
                <button
                    onClick={() => setActiveTab('genreManagement')}
                    className={`py-2 px-4 sm:py-3 sm:px-6 rounded-lg font-medium transition-all duration-300 ml-1 sm:ml-2 text-sm sm:text-base ${activeTab === 'genreManagement' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                >
                    Genre Management
                </button>
                <button
                    onClick={() => setActiveTab('borrowingRules')}
                    className={`py-2 px-4 sm:py-3 sm:px-6 rounded-lg font-medium transition-all duration-300 ml-1 sm:ml-2 text-sm sm:text-base ${activeTab === 'borrowingRules' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-700 hover:bg-gray-100'
                        }`}
                >
                    Borrowing Rules
                </button>
            </div>

            {/* Settings Content Area */}
            <section>
                {renderContent()}
            </section>
        </div>
    );
};

export default Settings;

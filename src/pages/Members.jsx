// import React, { useState } from 'react';

// // Members Component
// const Members = () => {
//     // Placeholder data for members
//     const [members, setMembers] = useState([
//         { id: 101, name: 'Alice Johnson', memberId: 'M001', contact: 'alice.j@example.com', status: 'Active' },
//         { id: 102, name: 'Bob Williams', memberId: 'M002', contact: 'bob.w@example.com', status: 'Active' },
//         { id: 103, name: 'Charlie Brown', memberId: 'M003', contact: 'charlie.b@example.com', status: 'Inactive' },
//         { id: 104, name: 'Diana Prince', memberId: 'M004', contact: 'diana.p@example.com', status: 'Active' },
//         { id: 105, name: 'Eve Adams', memberId: 'M005', contact: 'eve.a@example.com', status: 'Active' },
//         { id: 106, name: 'Frank White', memberId: 'M006', contact: 'frank.w@example.com', status: 'Inactive' },
//         { id: 107, name: 'Grace Lee', memberId: 'M007', contact: 'grace.l@example.com', status: 'Active' },
//         { id: 108, name: 'Henry Green', memberId: 'M008', contact: 'henry.g@example.com', status: 'Active' },
//         { id: 109, name: 'Ivy King', memberId: 'M009', contact: 'ivy.k@example.com', status: 'Active' },
//         { id: 110, name: 'Jack Hall', memberId: 'M010', contact: 'jack.h@example.com', status: 'Inactive' },
//     ]);

//     const [searchTerm, setSearchTerm] = useState('');
//     const [filterStatus, setFilterStatus] = useState('All');

//     // Filtered members based on search term and status
//     const filteredMembers = members.filter(member => {
//         const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             member.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
//             member.contact.toLowerCase().includes(searchTerm.toLowerCase());
//         const matchesStatus = filterStatus === 'All' || member.status === filterStatus;
//         return matchesSearch && matchesStatus;
//     });

//     // Unique statuses for the filter dropdown
//     const statuses = ['All', ...new Set(members.map(member => member.status))];

//     // Handle adding a new member (placeholder for now)
//     const handleAddMember = () => {
//         // In a real app, this would open a modal or navigate to a form
//         // For now, we'll use a simple alert
//         const newMemberName = prompt('Enter new member name:');
//         if (newMemberName) {
//             const newId = Math.max(...members.map(m => m.id)) + 1;
//             const newMember = {
//                 id: newId,
//                 name: newMemberName,
//                 memberId: `M${String(newId).padStart(3, '0')}`,
//                 contact: `${newMemberName.toLowerCase().replace(/\s/g, '.')}@example.com`,
//                 status: 'Active'
//             };
//             setMembers([...members, newMember]);
//             alert(`${newMemberName} added successfully!`);
//         }
//     };

//     // Handle editing a member (placeholder for now)
//     const handleEditMember = (memberId) => {
//         alert(`Edit Member with ID: ${memberId} functionality would go here!`);
//         // In a real app, this would open a modal pre-filled with member data
//     };

//     // Handle deleting a member (placeholder for now)
//     const handleDeleteMember = (memberId) => {
//         if (confirm(`Are you sure you want to delete member with ID: ${memberId}?`)) {
//             setMembers(members.filter(member => member.id !== memberId));
//         }
//     };

//     return (
//         <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//             <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Members Management 👥</h1>

//             {/* Controls Section: Search, Filter, Add Member */}
//             <section className="mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
//                 <input
//                     type="text"
//                     placeholder="Search by name, ID, or contact..."
//                     className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-grow w-full sm:w-auto"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                 />
//                 <select
//                     className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
//                     value={filterStatus}
//                     onChange={(e) => setFilterStatus(e.target.value)}
//                 >
//                     {statuses.map((status) => (
//                         <option key={status} value={status}>
//                             {status}
//                         </option>
//                     ))}
//                 </select>
//                 <button
//                     onClick={handleAddMember}
//                     className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
//                      focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
//                 >
//                     ➕ Register New Member
//                 </button>
//             </section>

//             {/* Members List Table */}
//             <section>
//                 <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
//                     {filteredMembers.length > 0 ? (
//                         <table className="min-w-full divide-y divide-gray-200">
//                             <thead className="bg-gray-50">
//                                 <tr>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
//                                         Name
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Member ID
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Contact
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
//                                 {filteredMembers.map((member) => (
//                                     <tr key={member.id} className="hover:bg-gray-50 transition-colors duration-150">
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
//                                             {member.name}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {member.memberId}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
//                                             {member.contact}
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-sm">
//                                             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${member.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//                                                 }`}>
//                                                 {member.status}
//                                             </span>
//                                         </td>
//                                         <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
//                                             <button
//                                                 onClick={() => handleEditMember(member.id)}
//                                                 className="text-blue-600 hover:text-blue-900 mr-4 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-1"
//                                                 title="Edit Member"
//                                             >
//                                                 ✏️
//                                             </button>
//                                             <button
//                                                 onClick={() => handleDeleteMember(member.id)}
//                                                 className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
//                                                 title="Delete Member"
//                                             >
//                                                 🗑️
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                             </tbody>
//                         </table>
//                     ) : (
//                         <p className="text-center text-gray-600 py-8">No members found matching your criteria.</p>
//                     )}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default Members;

//Reponsive

import React, { useState } from 'react';

// Members Component
const Members = () => {
  // Placeholder data for members
  const [members, setMembers] = useState([
    { id: 101, name: 'Alice Johnson', memberId: 'M001', contact: 'alice.j@example.com', status: 'Active' },
    { id: 102, name: 'Bob Williams', memberId: 'M002', contact: 'bob.w@example.com', status: 'Active' },
    { id: 103, name: 'Charlie Brown', memberId: 'M003', contact: 'charlie.b@example.com', status: 'Inactive' },
    { id: 104, name: 'Diana Prince', memberId: 'M004', contact: 'diana.p@example.com', status: 'Active' },
    { id: 105, name: 'Eve Adams', memberId: 'M005', contact: 'eve.a@example.com', status: 'Active' },
    { id: 106, name: 'Frank White', memberId: 'M006', contact: 'frank.w@example.com', status: 'Inactive' },
    { id: 107, name: 'Grace Lee', memberId: 'M007', contact: 'grace.l@example.com', status: 'Active' },
    { id: 108, name: 'Henry Green', memberId: 'M008', contact: 'henry.g@example.com', status: 'Active' },
    { id: 109, name: 'Ivy King', memberId: 'M009', contact: 'ivy.k@example.com', status: 'Active' },
    { id: 110, name: 'Jack Hall', memberId: 'M010', contact: 'jack.h@example.com', status: 'Inactive' },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  // Filtered members based on search term and status
  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.memberId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          member.contact.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'All' || member.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Unique statuses for the filter dropdown
  const statuses = ['All', ...new Set(members.map(member => member.status))];

  // Handle adding a new member (placeholder for now)
  const handleAddMember = () => {
    // In a real app, this would open a modal or navigate to a form
    // For now, we'll use a simple prompt for demonstration
    const newMemberName = prompt('Enter new member name:');
    if (newMemberName) {
      const newId = Math.max(...members.map(m => m.id)) + 1;
      const newMember = {
        id: newId,
        name: newMemberName,
        memberId: `M${String(newId).padStart(3, '0')}`,
        contact: `${newMemberName.toLowerCase().replace(/\s/g, '.')}@example.com`,
        status: 'Active'
      };
      setMembers([...members, newMember]);
      alert(`${newMemberName} added successfully!`);
    }
  };

  // Handle editing a member (placeholder for now)
  const handleEditMember = (memberId) => {
    alert(`Edit Member with ID: ${memberId} functionality would go here!`);
    // In a real app, this would open a modal pre-filled with member data
  };

  // Handle deleting a member (placeholder for now)
  const handleDeleteMember = (memberId) => {
    if (confirm(`Are you sure you want to delete member with ID: ${memberId}?`)) {
      setMembers(members.filter(member => member.id !== memberId));
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Members Management 👥</h1>

      {/* Controls Section: Search, Filter, Add Member */}
      <section className="mb-6 sm:mb-8 bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <input
          type="text"
          placeholder="Search by name, ID, or contact..."
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:flex-grow sm:w-auto"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <select
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <button
          onClick={handleAddMember}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
                     focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
        >
          ➕ Register New Member
        </button>
      </section>

      {/* Members List Table */}
      <section>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
          {filteredMembers.length > 0 ? (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider rounded-tl-lg">
                    Name
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Member ID
                  </th>
                  <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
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
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50 transition-colors duration-150">
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {member.name}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {member.memberId}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">
                      {member.contact}
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        member.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {member.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-center text-sm font-medium">
                      <button
                        onClick={() => handleEditMember(member.id)}
                        className="text-blue-600 hover:text-blue-900 mr-2 sm:mr-4 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded-md p-1"
                        title="Edit Member"
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="text-red-600 hover:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-300 rounded-md p-1"
                        title="Delete Member"
                      >
                        🗑️
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-center text-gray-600 py-8">No members found matching your criteria.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Members;

// import React from 'react';

// // Dashboard Component
// const Dashboard = () => {
//   // Placeholder data for demonstration purposes
//   const stats = [
//     { label: 'Total Books', value: 1250, icon: '📚' },
//     { label: 'Books Available', value: 875, icon: '✅' },
//     { label: 'Books Borrowed', value: 375, icon: '📤' },
//     { label: 'Overdue Books', value: 15, icon: '⚠️' },
//     { label: 'Active Members', value: 520, icon: '👥' },
//   ];

//   const recentActivities = [
//     { type: 'Borrowed', item: 'The Great Gatsby', member: 'Alice Johnson', date: '2024-07-30' },
//     { type: 'Returned', item: '1984', member: 'Bob Williams', date: '2024-07-29' },
//     { type: 'Borrowed', item: 'To Kill a Mockingbird', member: 'Charlie Brown', date: '2024-07-28' },
//     { type: 'Returned', item: 'Pride and Prejudice', member: 'Diana Prince', date: '2024-07-27' },
//     { type: 'Borrowed', item: 'The Catcher in the Rye', member: 'Eve Adams', date: '2024-07-26' },
//   ];

//   const quickLinks = [
//     { label: 'Add New Book', path: '#', icon: '➕' },
//     { label: 'Register Member', path: '#', icon: '👤' },
//     { label: 'Borrow Book', path: '#', icon: '📖' },
//     { label: 'Return Book', path: '#', icon: '↩️' },
//   ];

//   return (
//     <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//       <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Library Dashboard 📊</h1>

//       {/* Statistics Section */}
//       <section className="mb-10">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-6 border-b-2 border-blue-300 pb-2">
//           Overview
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
//           {stats.map((stat, index) => (
//             <div
//               key={index}
//               className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out
//                          flex flex-col items-center text-center border border-gray-200"
//             >
//               <div className="text-5xl mb-3">{stat.icon}</div>
//               <p className="text-lg font-medium text-gray-600 mb-1">{stat.label}</p>
//               <p className="text-4xl font-bold text-blue-700">{stat.value}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Recent Activity Section */}
//       <section className="mb-10">
//         <h2 className="text-2xl font-semibold text-gray-700 mb-6 border-b-2 border-blue-300 pb-2">
//           Recent Activity
//         </h2>
//         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//           <ul className="divide-y divide-gray-200">
//             {recentActivities.map((activity, index) => (
//               <li key={index} className="py-4 flex items-center justify-between">
//                 <div className="flex items-center">
//                   <span className="text-2xl mr-4">
//                     {activity.type === 'Borrowed' ? '➡️' : '⬅️'}
//                   </span>
//                   <div>
//                     <p className="text-lg font-medium text-gray-800">
//                       <span className="font-bold">{activity.item}</span> {activity.type === 'Borrowed' ? 'borrowed by' : 'returned by'}
//                       <span className="text-blue-600 ml-1">{activity.member}</span>
//                     </p>
//                     <p className="text-sm text-gray-500">{activity.date}</p>
//                   </div>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </section>

//       {/* Quick Links Section */}
//       <section>
//         <h2 className="text-2xl font-semibold text-gray-700 mb-6 border-b-2 border-blue-300 pb-2">
//           Quick Actions
//         </h2>
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {quickLinks.map((link, index) => (
//             <a
//               key={index}
//               href={link.path}
//               className="bg-blue-600 text-white p-6 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg
//                          transition-all duration-300 ease-in-out flex flex-col items-center text-center
//                          transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               <div className="text-5xl mb-3">{link.icon}</div>
//               <p className="text-xl font-semibold">{link.label}</p>
//             </a>
//           ))}
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Dashboard;

import React from 'react';

// Dashboard Component
const Dashboard = () => {
  // Placeholder data for demonstration purposes
  const stats = [
    { label: 'Total Books', value: 1250, icon: '📚' },
    { label: 'Books Available', value: 875, icon: '✅' },
    { label: 'Books Borrowed', value: 375, icon: '📤' },
    { label: 'Overdue Books', value: 15, icon: '⚠️' },
    { label: 'Active Members', value: 520, icon: '👥' },
  ];

  const recentActivities = [
    { type: 'Borrowed', item: 'The Great Gatsby', member: 'Alice Johnson', date: '2024-07-30' },
    { type: 'Returned', item: '1984', member: 'Bob Williams', date: '2024-07-29' },
    { type: 'Borrowed', item: 'To Kill a Mockingbird', member: 'Charlie Brown', date: '2024-07-28' },
    { type: 'Returned', item: 'Pride and Prejudice', member: 'Diana Prince', date: '2024-07-27' },
    { type: 'Borrowed', item: 'The Catcher in the Rye', member: 'Eve Adams', date: '2024-07-26' },
  ];

  const quickLinks = [
    { label: 'Add New Book', path: '#', icon: '➕' },
    { label: 'Register Member', path: '#', icon: '👤' },
    { label: 'Borrow Book', path: '#', icon: '📖' },
    { label: 'Return Book', path: '#', icon: '↩️' },
  ];

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Library Dashboard 📊</h1>

      {/* Statistics Section */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6 border-b-2 border-blue-300 pb-2">
          Overview
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 ease-in-out
                         flex flex-col items-center text-center border border-gray-200"
            >
              <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">{stat.icon}</div>
              <p className="text-base sm:text-lg font-medium text-gray-600 mb-1">{stat.label}</p>
              <p className="text-3xl sm:text-4xl font-bold text-blue-700">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="mb-8 sm:mb-10">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6 border-b-2 border-blue-300 pb-2">
          Recent Activity
        </h2>
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
          <ul className="divide-y divide-gray-200">
            {recentActivities.map((activity, index) => (
              <li key={index} className="py-3 sm:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between">
                <div className="flex items-center mb-2 sm:mb-0">
                  <span className="text-xl sm:text-2xl mr-3 sm:mr-4">
                    {activity.type === 'Borrowed' ? '➡️' : '⬅️'}
                  </span>
                  <div>
                    <p className="text-base sm:text-lg font-medium text-gray-800">
                      <span className="font-bold">{activity.item}</span> {activity.type === 'Borrowed' ? 'borrowed by' : 'returned by'}
                      <span className="text-blue-600 ml-1">{activity.member}</span>
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500">{activity.date}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Quick Links Section */}
      <section>
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700 mb-4 sm:mb-6 border-b-2 border-blue-300 pb-2">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {quickLinks.map((link, index) => (
            <a
              key={index}
              href={link.path}
              className="bg-blue-600 text-white p-4 sm:p-6 rounded-xl shadow-md hover:bg-blue-700 hover:shadow-lg
                         transition-all duration-300 ease-in-out flex flex-col items-center text-center
                         transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-300"
            >
              <div className="text-4xl sm:text-5xl mb-2 sm:mb-3">{link.icon}</div>
              <p className="text-lg sm:text-xl font-semibold">{link.label}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

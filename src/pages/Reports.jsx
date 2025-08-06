// import React, { useState, useEffect } from 'react';
// // Assuming you might use a charting library like Recharts for actual charts
// // import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// // Dummy Chart Component to demonstrate where a chart would go
// const DummyChart = ({ title, data, dataKey, valueKey }) => {
//     return (
//         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//             <h3 className="text-xl font-semibold text-gray-700 mb-4">{title}</h3>
//             <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-500">
//                 {/*
//           Replace this div with actual chart rendering code using a library like Recharts or Chart.js
//           Example with Recharts (uncomment and install recharts if needed):
//           <ResponsiveContainer width="100%" height="100%">
//             <BarChart data={data}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey={dataKey} />
//               <YAxis />
//               <Tooltip />
//               <Legend />
//               <Bar dataKey={valueKey} fill="#8884d8" />
//             </BarChart>
//           </ResponsiveContainer>
//         */}
//                 <p>Placeholder for a {title} chart</p>
//             </div>
//         </div>
//     );
// };

// // Reports Component
// const Reports = () => {
//     const [reportType, setReportType] = useState('popularBooks');
//     const [startDate, setStartDate] = useState('2024-01-01');
//     const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
//     const [reportData, setReportData] = useState(null);
//     const [loading, setLoading] = useState(false);

//     // Placeholder data for different report types
//     const dummyReportData = {
//         popularBooks: [
//             { title: 'The Martian', borrows: 120 },
//             { title: 'Project Hail Mary', borrows: 95 },
//             { title: 'Dune', borrows: 80 },
//             { title: '1984', borrows: 75 },
//             { title: 'The Great Gatsby', borrows: 70 },
//         ],
//         activeMembers: [
//             { name: 'Alice Johnson', borrows: 15 },
//             { name: 'Bob Williams', borrows: 12 },
//             { name: 'Grace Lee', borrows: 10 },
//             { name: 'John Doe', borrows: 8 },
//             { name: 'Jane Smith', borrows: 7 },
//         ],
//         overdueStatistics: [
//             { month: 'Jan', overdue: 5 },
//             { month: 'Feb', overdue: 8 },
//             { month: 'Mar', overdue: 6 },
//             { month: 'Apr', overdue: 10 },
//             { month: 'May', overdue: 7 },
//             { month: 'Jun', overdue: 12 },
//             { month: 'Jul', overdue: 9 },
//         ],
//     };

//     // Simulate fetching report data
//     useEffect(() => {
//         setLoading(true);
//         // In a real application, you would make an API call here
//         const timer = setTimeout(() => {
//             setReportData(dummyReportData[reportType]);
//             setLoading(false);
//         }, 500); // Simulate network delay
//         return () => clearTimeout(timer);
//     }, [reportType, startDate, endDate]); // Re-fetch when report type or dates change

//     const handleGenerateReport = () => {
//         // This function would trigger the actual data fetching based on selected criteria
//         // For now, useEffect already handles it based on reportType, startDate, endDate changes
//         console.log(`Generating report for ${reportType} from ${startDate} to ${endDate}`);
//     };

//     const renderReportContent = () => {
//         if (loading) {
//             return (
//                 <div className="text-center py-10 text-gray-600">
//                     <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
//                     Loading Report Data...
//                 </div>
//             );
//         }

//         if (!reportData || reportData.length === 0) {
//             return <p className="text-center text-gray-600 py-8">No data available for this report type or date range.</p>;
//         }

//         switch (reportType) {
//             case 'popularBooks':
//                 return (
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                             <h3 className="text-xl font-semibold text-gray-700 mb-4">Top 5 Popular Books</h3>
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                     <tr>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Book Title
//                                         </th>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Borrows
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                     {reportData.map((item, index) => (
//                                         <tr key={index} className="hover:bg-gray-50">
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.title}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.borrows}</td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                         <DummyChart title="Popular Books Chart" data={reportData} dataKey="title" valueKey="borrows" />
//                     </div>
//                 );
//             case 'activeMembers':
//                 return (
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                             <h3 className="text-xl font-semibold text-gray-700 mb-4">Top 5 Active Members</h3>
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                     <tr>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Member Name
//                                         </th>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Books Borrowed
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                     {reportData.map((item, index) => (
//                                         <tr key={index} className="hover:bg-gray-50">
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.borrows}</td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                         <DummyChart title="Active Members Chart" data={reportData} dataKey="name" valueKey="borrows" />
//                     </div>
//                 );
//             case 'overdueStatistics':
//                 return (
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                         <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
//                             <h3 className="text-xl font-semibold text-gray-700 mb-4">Monthly Overdue Books</h3>
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                     <tr>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Month
//                                         </th>
//                                         <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                             Overdue Count
//                                         </th>
//                                     </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                     {reportData.map((item, index) => (
//                                         <tr key={index} className="hover:bg-gray-50">
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.month}</td>
//                                             <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{item.overdue}</td>
//                                         </tr>
//                                     ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                         <DummyChart title="Overdue Books Chart" data={reportData} dataKey="month" valueKey="overdue" />
//                     </div>
//                 );
//             default:
//                 return <p className="text-center text-gray-600 py-8">Select a report type to view data.</p>;
//         }
//     };

//     return (
//         <div className="p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
//             <h1 className="text-4xl font-extrabold text-gray-800 mb-8 text-center">Library Reports 📈</h1>

//             {/* Report Controls Section */}
//             <section className="mb-8 bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
//                 <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
//                     <select
//                         className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
//                         value={reportType}
//                         onChange={(e) => setReportType(e.target.value)}
//                     >
//                         <option value="popularBooks">Popular Books</option>
//                         <option value="activeMembers">Active Members</option>
//                         <option value="overdueStatistics">Overdue Statistics</option>
//                         {/* Add more report types here */}
//                     </select>
//                     <input
//                         type="date"
//                         className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
//                         value={startDate}
//                         onChange={(e) => setStartDate(e.target.value)}
//                     />
//                     <input
//                         type="date"
//                         className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
//                         value={endDate}
//                         onChange={(e) => setEndDate(e.target.value)}
//                     />
//                 </div>
//                 <button
//                     onClick={handleGenerateReport}
//                     className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
//                      focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
//                 >
//                     Generate Report
//                 </button>
//             </section>

//             {/* Report Display Area */}
//             <section>
//                 {renderReportContent()}
//             </section>
//         </div>
//     );
// };

// export default Reports;

//Reponsive

import React, { useState, useEffect } from 'react';
// Assuming you might use a charting library like Recharts for actual charts
// import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Dummy Chart Component to demonstrate where a chart would go
const DummyChart = ({ title, data, dataKey, valueKey }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200">
      <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">{title}</h3>
      <div className="flex items-center justify-center h-48 sm:h-64 bg-gray-50 rounded-lg border border-dashed border-gray-300 text-gray-500 text-sm sm:text-base">
        {/*
          Replace this div with actual chart rendering code using a library like Recharts or Chart.js
          Example with Recharts (uncomment and install recharts if needed):
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={dataKey} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey={valueKey} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        */}
        <p>Placeholder for a {title} chart</p>
      </div>
    </div>
  );
};

// Reports Component
const Reports = () => {
  const [reportType, setReportType] = useState('popularBooks');
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  // Placeholder data for different report types
  const dummyReportData = {
    popularBooks: [
      { title: 'The Martian', borrows: 120 },
      { title: 'Project Hail Mary', borrows: 95 },
      { title: 'Dune', borrows: 80 },
      { title: '1984', borrows: 75 },
      { title: 'The Great Gatsby', borrows: 70 },
    ],
    activeMembers: [
      { name: 'Alice Johnson', borrows: 15 },
      { name: 'Bob Williams', borrows: 12 },
      { name: 'Grace Lee', borrows: 10 },
      { name: 'John Doe', borrows: 8 },
      { name: 'Jane Smith', borrows: 7 },
    ],
    overdueStatistics: [
      { month: 'Jan', overdue: 5 },
      { month: 'Feb', overdue: 8 },
      { month: 'Mar', overdue: 6 },
      { month: 'Apr', overdue: 10 },
      { month: 'May', overdue: 7 },
      { month: 'Jun', overdue: 12 },
      { month: 'Jul', overdue: 9 },
    ],
  };

  // Simulate fetching report data
  useEffect(() => {
    setLoading(true);
    // In a real application, you would make an API call here
    const timer = setTimeout(() => {
      setReportData(dummyReportData[reportType]);
      setLoading(false);
    }, 500); // Simulate network delay
    return () => clearTimeout(timer);
  }, [reportType, startDate, endDate]); // Re-fetch when report type or dates change

  const handleGenerateReport = () => {
    // This function would trigger the actual data fetching based on selected criteria
    // For now, useEffect already handles it based on reportType, startDate, endDate changes
    console.log(`Generating report for ${reportType} from ${startDate} to ${endDate}`);
  };

  const renderReportContent = () => {
    if (loading) {
      return (
        <div className="text-center py-8 sm:py-10 text-gray-600">
          <div className="animate-spin rounded-full h-10 w-10 sm:h-12 sm:w-12 border-b-2 border-blue-500 mx-auto mb-3 sm:mb-4"></div>
          Loading Report Data...
        </div>
      );
    }

    if (!reportData || reportData.length === 0) {
      return <p className="text-center text-gray-600 py-8">No data available for this report type or date range.</p>;
    }

    switch (reportType) {
      case 'popularBooks':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Top 5 Popular Books</h3>
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Book Title
                    </th>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Borrows
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reportData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.title}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">{item.borrows}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DummyChart title="Popular Books Chart" data={reportData} dataKey="title" valueKey="borrows" />
          </div>
        );
      case 'activeMembers':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Top 5 Active Members</h3>
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Member Name
                    </th>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Books Borrowed
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reportData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.name}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">{item.borrows}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DummyChart title="Active Members Chart" data={reportData} dataKey="name" valueKey="borrows" />
          </div>
        );
      case 'overdueStatistics':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 overflow-x-auto">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-3 sm:mb-4">Monthly Overdue Books</h3>
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Month
                    </th>
                    <th className="px-4 py-2 sm:px-6 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Overdue Count
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {reportData.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.month}</td>
                      <td className="px-4 py-3 sm:px-6 sm:py-4 whitespace-nowrap text-sm text-gray-700">{item.overdue}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <DummyChart title="Overdue Books Chart" data={reportData} dataKey="month" valueKey="overdue" />
          </div>
        );
      default:
        return <p className="text-center text-gray-600 py-8">Select a report type to view data.</p>;
    }
  };

  return (
    <div className="p-4 sm:p-6 bg-gray-100 min-h-screen rounded-lg shadow-inner">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 sm:mb-8 text-center">Library Reports 📈</h1>

      {/* Report Controls Section */}
      <section className="mb-6 sm:mb-8 bg-white p-4 sm:p-6 rounded-xl shadow-md border border-gray-200 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <select
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
          >
            <option value="popularBooks">Popular Books</option>
            <option value="activeMembers">Active Members</option>
            <option value="overdueStatistics">Overdue Statistics</option>
            {/* Add more report types here */}
          </select>
          <input
            type="date"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
          <input
            type="date"
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
        <button
          onClick={handleGenerateReport}
          className="bg-blue-600 text-white py-3 px-6 rounded-lg shadow-md hover:bg-blue-700 transition-colors duration-300
                     focus:outline-none focus:ring-2 focus:ring-blue-300 w-full sm:w-auto"
        >
          Generate Report
        </button>
      </section>

      {/* Report Display Area */}
      <section>
        {renderReportContent()}
      </section>
    </div>
  );
};

export default Reports;


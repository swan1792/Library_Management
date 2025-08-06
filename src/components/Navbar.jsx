// import React, { useState } from 'react';

// // Main App component that renders the navigation bar
// const Navbar = () => {
//   // State to manage the mobile menu's open/close status
//   const [isOpen, setIsOpen] = useState(false);

//   // Function to toggle the mobile menu
//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     // Navigation bar container
//     <nav className="bg-gradient-to-r from-blue-700 to-blue-900 p-4 shadow-lg rounded-b-lg">
//       <div className="container mx-auto flex justify-between items-center flex-wrap">
//         {/* Brand/Logo Section */}
//         <div className="text-white text-3xl font-extrabold tracking-wide rounded-lg p-2">
//           <a href="#" className="hover:text-blue-200 transition duration-300 ease-in-out">
//             LibraryPro 📚
//           </a>
//         </div>

//         {/* Mobile menu button (hamburger icon) */}
//         <div className="block lg:hidden">
//           <button
//             onClick={toggleMenu}
//             className="text-white focus:outline-none focus:ring-2 focus:ring-blue-300 p-2 rounded-md transition duration-300 ease-in-out hover:bg-blue-600"
//             aria-label="Toggle navigation"
//           >
//             {/* Hamburger icon SVG */}
//             <svg
//               className="w-8 h-8"
//               fill="none"
//               stroke="currentColor"
//               viewBox="0 0 24 24"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               {isOpen ? (
//                 // 'X' icon when menu is open
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M6 18L18 6M6 6l12 12"
//                 ></path>
//               ) : (
//                 // Hamburger icon when menu is closed
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d="M4 6h16M4 12h16M4 18h16"
//                 ></path>
//               )}
//             </svg>
//           </button>
//         </div>

//         {/* Navigation links - hidden on small screens, shown on large screens */}
//         <div
//           className={`w-full lg:flex lg:items-center lg:w-auto transition-all duration-300 ease-in-out ${isOpen ? 'block' : 'hidden'
//             }`}
//         >
//           <div className="text-lg lg:flex-grow">
//             {/* Individual navigation links */}
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Dashboard
//             </a>
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Books
//             </a>
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Members
//             </a>
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Borrowings
//             </a>
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Reports
//             </a>
//             <a
//               href="#"
//               className="block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200
//                          py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300"
//             >
//               Settings
//             </a>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import React, { useState } from 'react';
// Import Link and useLocation
// import { Link, useLocation } from 'react-router-dom';
import { Link } from 'react-router';
import { useLocation } from 'react-router';

// Navbar Component
const Navbar = () => {
  // State to manage the mobile menu's open/close status
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Get current location to highlight active link
  const location = useLocation();

  // Function to toggle the mobile menu
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Helper function to check if a link is active
  // It checks if the current path matches the link's path
  // For the Dashboard link, it also considers '/' as active if the current path is '/Dashboard'
  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/' || location.pathname === '/Dashboard';
    }
    return location.pathname === path;
  };

  return (
    // Navigation bar container
    <nav className="bg-gradient-to-r from-blue-700 to-blue-900 p-4 shadow-lg rounded-b-lg sticky top-0 z-10">
      <div className="container mx-auto flex justify-between items-center flex-wrap">
        {/* Brand/Logo Section */}
        <div className="text-white text-3xl font-extrabold tracking-wide rounded-lg p-2">
          {/* Link to the root path, which will render the Dashboard component */}
          <Link to="/" className="hover:text-blue-200 transition duration-300 ease-in-out">
            LibraryPro 📚
          </Link>
        </div>

        {/* Mobile menu button (hamburger icon) */}
        <div className="block lg:hidden">
          <button
            onClick={toggleMenu}
            className="text-white focus:outline-none focus:ring-2 focus:ring-blue-300 p-2 rounded-md transition duration-300 ease-in-out hover:bg-blue-600"
            aria-label="Toggle navigation"
          >
            {/* Hamburger icon SVG */}
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                // 'X' icon when menu is open
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              ) : (
                // Hamburger icon when menu is closed
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              )}
            </svg>
          </button>
        </div>

        {/* Navigation links - hidden on small screens, shown on large screens */}
        <div
          className={`w-full lg:flex lg:items-center lg:w-auto transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'block' : 'hidden'
          }`}
        >
          <div className="text-lg lg:flex-grow">
            {/* Individual navigation links using Link component */}
            <Link
              to="/Dashboard" // Updated path to match router
              onClick={() => setIsMenuOpen(false)} // Close menu on click
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Dashboard') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Dashboard
            </Link>
            <Link
              to="/Books" // Updated path to match router
              onClick={() => setIsMenuOpen(false)}
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Books') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Books
            </Link>
            <Link
              to="/Members" // Updated path to match router
              onClick={() => setIsMenuOpen(false)}
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Members') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Members
            </Link>
            <Link
              to="/Borrowings" // Updated path to match router
              onClick={() => setIsMenuOpen(false)}
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Borrowings') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Borrowings
            </Link>
            <Link
              to="/Reports" // Updated path to match router
              onClick={() => setIsMenuOpen(false)}
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200 mr-8
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Reports') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Reports
            </Link>
            <Link
              to="/Settings" // Updated path to match router
              onClick={() => setIsMenuOpen(false)}
              className={`block mt-4 lg:inline-block lg:mt-0 text-white hover:text-blue-200
                         py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-300
                         ${isActive('/Settings') ? 'bg-blue-800 font-bold' : ''}`}
            >
              Settings
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;



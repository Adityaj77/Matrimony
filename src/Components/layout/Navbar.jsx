//   // // components/layout/Navbar.jsx
//   // import React from "react";
//   // import { NavLink } from "react-router-dom";

//   // const navItems = [
//   //   { name: "Home", path: "/" },
//   //   { name: "Search Profiles", path: "/search-profiles" },
//   //   { name: "Brides", path: "/brides" },
//   //   { name: "Grooms", path: "/grooms" },
//   //   { name: "Success Stories", path: "/success-stories" },
//   //   { name: "Membership Plans", path: "/plans" },
//   //   { name: "Contact Us", path: "/contact" },
//   // ];

//   // const Navbar = () => {
//   //   return (
//   //     <nav className="w-full shadow-sm border-b border-orange-500">
//   //       {/* Top Section */}
//   //       <div className="flex justify-between items-center px-10 py-3 bg-orange">
//   //         <div className="text-2xl font-bold text-gray-800">Matrimony Logo</div>
//   //         <div className="flex space-x-3">
//   //           <NavLink
//   //             to="/signin"
//   //             className="border border-orange-500 text-orange-500 px-5 py-1 rounded-full hover:bg-orange-50 transition"
//   //           >
//   //             Sign In
//   //           </NavLink>
//   //           <NavLink
//   //             to="/signup"
//   //             className="bg-orange-500 text-white px-5 py-1 rounded-full hover:bg-orange-600 transition"
//   //           >
//   //             Sign Up
//   //           </NavLink>
//   //         </div>
//   //       </div>

//   //       {/* Bottom Section */}
//   //       <div className="flex justify-center bg-gradient-to-b from-orange-300 to-white border-t border-orange-100">
//   //         <ul className="flex flex-wrap justify-center space-x-8 py-3 font-medium text-gray-700">
//   //           {navItems.map((item) => (
//   //             <li key={item.name}>
//   //               <NavLink
//   //                 to={item.path}
//   //                 end={item.path === "/"}
//   //                 className={({ isActive }) =>
//   //                   isActive
//   //                     ? "text-black font-semibold border-b-2 border-orange-500 pb-1"
//   //                     : "hover:text-orange-500 transition"
//   //                 }
//   //               >
//   //                 {item.name}
//   //               </NavLink>
//   //             </li>
//   //           ))}
//   //         </ul>
//   //       </div>
//   //     </nav>
//   //   );
//   // };

//   // export default Navbar;



//   // components/layout/Navbar.jsx
// import React from "react";
// import { NavLink } from "react-router-dom";

// const navItems = [
//   { name: "Home", path: "/" },
//   { name: "Search Profiles", path: "/search-profiles" },
//   { name: "Brides", path: "/brides" },
//   { name: "Grooms", path: "/grooms" },
//   { name: "Success Stories", path: "/success-stories" },
//   { name: "Membership Plans", path: "/plans" },
//   { name: "Contact Us", path: "/contact" },
// ];

// const Navbar = () => {
//   return (
//     <nav className="w-full sticky top-0 z-50 shadow-md border-b border-orange-500 bg-white backdrop-blur-md bg-opacity-95 transition-all duration-300">
//       {/* Top Section */}
//       <div className="flex justify-between items-center px-10 py-3">
//         <div className="text-2xl font-bold text-gray-800">
//           Matrimony <span className="text-orange-500">Logo</span>
//         </div>

//         <div className="flex space-x-3">
//           <NavLink
//             to="/signin"
//             className="border border-orange-500 text-orange-500 px-5 py-1 rounded-full hover:bg-orange-50 transition"
//           >
//             Sign In
//           </NavLink>
//           <NavLink
//             to="/signup"
//             className="bg-orange-500 text-white px-5 py-1 rounded-full hover:bg-orange-600 transition"
//           >
//             Sign Up
//           </NavLink>
//         </div>
//       </div>

//       {/* Bottom Section */}
//       <div className="flex justify-center bg-gradient-to-b from-orange-300 to-white border-t border-orange-100">
//       {/* <div className="flex justify-center bg-red-300  border-orange-100"> */}
//         <ul className="flex flex-wrap justify-center space-x-8 py-3 font-medium text-black">
//           {navItems.map((item) => (
//             <li key={item.name}>
//               <NavLink
//                 to={item.path}
//                 end={item.path === "/"}
//                 className={({ isActive }) =>
//                   isActive
//                     ? "text-black font-semibold border-b-2 border-orange-500 pb-1"
//                     : "hover:text-orange-500 transition"
//                 }
//               >
//                 {item.name}
//               </NavLink>
//             </li>
//           ))}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;




// import React, { useState } from "react";
// import { NavLink } from "react-router-dom";
// import { Bell, Search, Menu, X } from "lucide-react";
// import NotificationSidebar from "../../components/NotificationPanel/NotificationPanel"; // ✅ Import your component (adjust path if needed)

// const navItems = [
//   { name: "Home", path: "/" },
//   { name: "Search Profiles", path: "/search-profiles" },
//   { name: "Brides", path: "/brides" },
//   { name: "Grooms", path: "/grooms" },
//   { name: "Success Stories", path: "/success-stories" },
//   { name: "Membership Plans", path: "/plans" },
//   { name: "Contact Us", path: "/contact" },
// ];

// const Navbar = () => {
//   const [openNotify, setOpenNotify] = useState(false);

//   return (
//     <>
//       {/* ================= NAVBAR ================= */}
//       <nav className="w-full sticky top-0 z-50 shadow-md border-b border-orange-500 bg-white/95 backdrop-blur-md transition-all duration-300">

//         {/* ------------ Top Section ------------ */}
//         <div className="flex justify-between items-center px-10 py-3">
//           {/* Logo */}
//           <div className="text-2xl font-bold text-gray-800">
//             Matrimony <span className="text-orange-500">Logo</span>
//           </div>

//           {/* Search Bar */}
//           <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-72 shadow-sm">
//             <Search size={18} className="text-gray-500" />
//             <input
//               type="text"
//               placeholder="Search..."
//               className="ml-2 bg-transparent outline-none w-full text-sm"
//             />
//           </div>

//           {/* Right Section Icons + Buttons */}
//           <div className="flex items-center gap-4">
//             {/* Notification Button */}
//             <button
//               onClick={() => setOpenNotify(true)}
//               className="relative p-2 hover:bg-orange-50 rounded-full"
//             >
//               <Bell size={22} className="text-orange-500" />
//               {/* Notification badge */}
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
//                 3
//               </span>
//             </button>

//             {/* Menu Icon (for future mobile menu) */}
//             <button className="p-2 hover:bg-orange-50 rounded-full md:hidden">
//               <Menu size={24} className="text-orange-500" />
//             </button>

//             {/* Auth Buttons */}
//             <div className="hidden md:flex items-center gap-3">
//               <NavLink
//                 to="/signin"
//                 className="border border-orange-500 text-orange-500 px-5 py-1 rounded-full hover:bg-orange-50 transition"
//               >
//                 Sign In
//               </NavLink>
//               <NavLink
//                 to="/signup"
//                 className="bg-orange-500 text-white px-5 py-1 rounded-full hover:bg-orange-600 transition"
//               >
//                 Sign Up
//               </NavLink>
//             </div>
//           </div>
//         </div>

//         {/* ------------ Bottom Menu Section ------------ */}
//         <div className="flex justify-center bg-orange-400 border-orange-100">
//           <ul className="flex flex-wrap justify-center space-x-8 py-3 font-medium text-black">
//             {navItems.map((item) => (
//               <li key={item.name}>
//                 <NavLink
//                   to={item.path}
//                   end={item.path === "/"}
//                   className={({ isActive }) =>
//                     isActive
//                       ? "text-black font-semibold border-b-2 border-orange-500 pb-1"
//                       : "hover:text-orange-400 transition"
//                   }
//                 >
//                   {item.name}
//                 </NavLink>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </nav>

//       {/* ================= NOTIFICATION SIDEBAR ================= */}
//       <NotificationSidebar open={openNotify} onClose={() => setOpenNotify(false)} />
//     </>
//   );
// };

// export default Navbar;


import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Bell, Search, Menu, User } from "lucide-react";
import NotificationSidebar from "../../components/NotificationPanel/NotificationPanel";
import { useAuth } from "../../context/AuthContext"; // ✅ import Auth

const navItems = [
  { name: "Home", path: "/" },
  { name: "Search Profiles", path: "/search-profiles" },
  { name: "Brides", path: "/brides" },
  { name: "Grooms", path: "/grooms" },
  { name: "Success Stories", path: "/success-stories" },
  { name: "Membership Plans", path: "/plans" },
  { name: "Contact Us", path: "/contact" },
];

const Navbar = () => {
  const { isLoggedIn, logout } = useAuth(); // ✅ access auth state
  const [openNotify, setOpenNotify] = useState(false);

  return (
    <>
      <nav className="w-full sticky top-0 z-50 shadow-md border-b border-orange-500 bg-white/95 backdrop-blur-md transition-all duration-300">
        {/* Top */}
        <div className="flex justify-between items-center px-10 py-3">
          <div className="text-2xl font-bold text-gray-800">
            Matrimony <span className="text-orange-500">Logo</span>
          </div>

          {/* Search Bar — show only when logged in */}
          {isLoggedIn && (
            <div className="hidden md:flex items-center bg-gray-100 px-4 py-2 rounded-full w-72 shadow-sm">
              <Search size={18} className="text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="ml-2 bg-transparent outline-none w-full text-sm"
              />
            </div>
          )}

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Notification Button — only if logged in */}
            {isLoggedIn && (
              <button
                onClick={() => setOpenNotify(true)}
                className="relative p-2 hover:bg-orange-50 rounded-full"
              >
                <Bell size={22} className="text-orange-500" />
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                  3
                </span>
              </button>
            )}

            {/* Profile / Logout — only if logged in */}
            {isLoggedIn && (
              <div className="flex items-center gap-2">
                <User className="text-orange-500" />
                <button
                  onClick={logout}
                  className="text-sm text-gray-600 hover:text-orange-500"
                >
                  Logout
                </button>
              </div>
            )}

            {/* Signin/Signup when not logged in */}
            {!isLoggedIn && (
              <div className="hidden md:flex items-center gap-3">
                <NavLink
                  to="/signin"
                  className="border border-orange-500 text-orange-500 px-5 py-1 rounded-full hover:bg-orange-50 transition"
                >
                  Sign In
                </NavLink>
                <NavLink
                  to="/signup"
                  className="bg-orange-500 text-white px-5 py-1 rounded-full hover:bg-orange-600 transition"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Menu */}
        <div className="flex justify-center bg-orange-400 border-orange-100">
          <ul className="flex flex-wrap justify-center space-x-8 py-3 font-medium text-black">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    isActive
                      ? "text-black font-semibold border-b-2 border-orange-500 pb-1"
                      : "hover:text-white transition"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Sidebar */}
      <NotificationSidebar open={openNotify} onClose={() => setOpenNotify(false)} />
    </>
  );
};

export default Navbar;

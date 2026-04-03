import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import NavLogo from "../assets/logo/PHSlonglogo.png";
import defaultPic from "../assets/user.png";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "./store/CartContext";
import { AuthContext } from "../components/shared/auth-context";

const Navbar = ({ openModal, openLoginModal, className }) => {
  const [nav, setNav] = useState(false);
  const { isLoggedIn, user, logout } = useContext(AuthContext);
  const { cartItems, isSidebarOpen, toggleSidebar } = useContext(CartContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showCertDropdown, setShowCertDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  const handleClickOutside = (event) => {
    if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
      setShowUserMenu(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const itemCount = Array.isArray(cartItems)
    ? cartItems.reduce((count, item) => count + (item.quantity || 0), 0)
    : 0;

  return (
    <div className={`absolute top-0 left-0 w-screen h-auto z-40 ${className}`}>
      <div className="px-2 flex justify-between items-center w-full">
        <div className="flex items-center">
          <Link to="/">
            <img
              className="h-[70px] mt-1 lg:h-[100px] lg:ml-20 pl-6"
              src={NavLogo}
              alt="Logo"
            />
          </Link>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden text-white md:flex md:pr-4 md:text-sm lg:text-lg">
          <ul className="space-x-4 hidden md:flex md:space-x-2 md:mr-3">
            {/* <li
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
              className="hover:bg-transparent hover:text-white"
            >
              <Link
                to="/corp"
                className={`${showDropdown ? "underline" : ""} hover:underline`}
              >
                Corporate Services
              </Link>
              {showDropdown && (
                <div className="absolute flex flex-col bg-white rounded-md shadow-md mr-10 mt-1 px-4 py-2 text-black">
                  <Link
                    to="/corp"
                    className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
                  >
                    Corporate Services Home
                  </Link>
                  <Link
                    to="/corp/agiletransformation"
                    className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
                  >
                    Agile Transformation
                  </Link>
                  <Link
                    to="/corp/agilecoaching"
                    className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
                  >
                    Agile Coaching
                  </Link>
                  <Link
                    to="/corp/agiletraining"
                    className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
                  >
                    Corporate Training
                  </Link>
                </div>
              )}
            </li> */}
            {/* <li
              onMouseEnter={() => setShowCertDropdown(true)}
              onMouseLeave={() => setShowCertDropdown(false)}
              className="relative hover:bg-transparent hover:text-white"
            >
              <Link
                to="/certifications"
                className={`${
                  showCertDropdown ? "underline" : ""
                } hover:underline`}
              >
                Search Products
              </Link>
              {showCertDropdown && (
                <div className="absolute flex flex-col bg-white rounded-md shadow-md mr-10 mt-1 px-4 py-2 text-black min-w-max">
                  <Link
                    to="/certification/live-course-inquiry"
                    className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
                  >
                    Search
                  </Link>
                  <hr className="my-2" />
                </div>
              )}
            </li> */}
            <button
              onClick={toggleSidebar}
              className="relative text-2xl hover:bg-white hover:text-sky-900 rounded-md"
            >
              <TiShoppingCart />
              {itemCount > 0 && (
                <span className="absolute bg-orange-500 px-1 rounded-full top-1 -right-1 text-xs text-black font-semibold">
                  {itemCount}
                </span>
              )}
            </button>
            <h1 className="self-center">|</h1>
          </ul>

          {!isLoggedIn ? (
            <>
              <button
                onClick={openLoginModal}
                className="bg-white text-sky-900 py-0 px-4 rounded-lg hover:bg-sky-950 hover:text-white"
              >
                Login
              </button>
              <button
                onClick={openModal}
                className="ease-in bg-white text-sky-900 py-0 px-4 ml-5 rounded-lg hover:bg-sky-950 hover:text-white"
              >
                Sign-up
              </button>
            </>
          ) : (
            <div
              className="flex items-center space-x-3"
              ref={userMenuRef}
              onMouseLeave={() => setShowUserMenu(false)}
            >
              <div
                className="flex flex-row justify-between items-center cursor-pointer"
                onMouseEnter={() => setShowUserMenu(true)}
              >
                <div
                  className={`${
                    showUserMenu ? "underline" : ""
                  } hover:underline p-2`}
                >
                  {user.firstName + " " + user.lastName || "User"}
                </div>
                <img
                  src={user.image || defaultPic}
                  alt="user_pic"
                  className="h-10 w-10 bg-slate-200 rounded-full"
                />
              </div>
              {showUserMenu && (
                <div className="absolute top-16 right-2 py-2 px-2 w-48 bg-white rounded-md shadow-xl z-50">
                  <Link
                    to="/user/profile"
                    className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
                  >
                    My Profile
                  </Link>
                  {isLoggedIn && user.role === "admin" && (
                    <Link
                      to="/admin/dashboard"
                      className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;

// import React, { useState, useEffect, useRef, useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import MenuIcon from "@mui/icons-material/Menu";
// import MenuOpenIcon from "@mui/icons-material/MenuOpen";
// import NavLogo from "../assets/logo/logolong.png";
// import defaultPic from "../assets/user.png";
// import { TiShoppingCart } from "react-icons/ti";
// import { CartContext } from "./store/CartContext";
// import { AuthContext } from "../components/shared/auth-context";

// const Navbar = ({ openModal, openLoginModal, openSidebar, className }) => {
//   const [nav, setNav] = useState(false);
//   const { isLoggedIn, user, logout } = useContext(AuthContext);
//   console.log("The user data:", user);
//   const [showDropdown, setShowDropdown] = useState(false);
//   const [showMobileDropdown, setShowMobileDropdown] = useState(false);
//   const [showUserMenu, setShowUserMenu] = useState(false);
//   const [showMobileUserMenu, setShowMobileUserMenu] = useState(false);
//   const [showCertDropdown, setShowCertDropdown] = useState(false);
//   const { cartItems, toggleSidebar } = useContext(CartContext);

//   const userMenuRef = useRef(null);
//   const navigate = useNavigate();

//   const handleClickOutside = (event) => {
//     if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
//       setShowUserMenu(false);
//     }
//   };

//   useEffect(() => {
//     document.addEventListener("mousedown", handleClickOutside);
//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, []);

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

//   const disableScrollClass = "no-scroll";

//   const toggleBodyScroll = (isNavOpen) => {
//     const body = document.body;

//     if (isNavOpen) {
//       body.classList.add(disableScrollClass);
//     } else {
//       body.classList.remove(disableScrollClass);
//     }
//   };

//   const handleMobileMenuClose = () => {
//     setNav(false);
//     setShowMobileDropdown(!showMobileDropdown);
//     toggleBodyScroll(!showMobileDropdown); // Toggle scrolling based on the menu state
//   };

//   return (
//     <div className={`absolute top-0 left-0 w-screen h-auto z-40 ${className}`}>
//       <div className="px-2 flex justify-between items-center w-full">
//         <div className="flex items-center">
//           <Link to="/">
//             <img
//               className="h-[70px] mt-1 lg:h-[100px] lg:ml-20 pl-6"
//               src={NavLogo}
//               alt="Logo"
//             />
//           </Link>
//         </div>

//         {/* Desktop Navbar */}
//         <div className="hidden text-white md:flex md:pr-4 md:text-sm lg:text-lg">
//           <ul className="space-x-4 hidden md:flex md:space-x-2 md:mr-3">
//             {/* <li
//               onMouseEnter={() => setShowDropdown(true)}
//               onMouseLeave={() => setShowDropdown(false)}
//               className="hover:bg-transparent hover:text-white"
//             >
//               <Link
//                 to="/corp"
//                 className={`${showDropdown ? "underline" : ""} hover:underline`}
//               >
//                 Corporate Services
//               </Link>
//               {showDropdown && (
//                 <div className="absolute flex flex-col bg-white rounded-md shadow-md mr-10 mt-1 px-4 py-2 text-black">
//                   <Link
//                     to="/corp"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Corporate Services Home
//                   </Link>
//                   <Link
//                     to="/corp/agiletransformation"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Agile Transformation
//                   </Link>
//                   <Link
//                     to="/corp/agilecoaching"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Agile Coaching
//                   </Link>
//                   <Link
//                     to="/corp/agiletraining"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Corporate Training
//                   </Link>
//                 </div>
//               )}
//             </li> */}
//             <li
//               onMouseEnter={() => setShowCertDropdown(true)}
//               onMouseLeave={() => setShowCertDropdown(false)}
//               className="relative hover:bg-transparent hover:text-white"
//             >
//               <Link
//                 to="/certifications"
//                 className={`${
//                   showCertDropdown ? "underline" : ""
//                 } hover:underline`}
//               >
//                 Search Products
//               </Link>
//               {showCertDropdown && (
//                 <div className="absolute flex flex-col bg-white rounded-md shadow-md mr-10 mt-1 px-4 py-2 text-black min-w-max">
//                   {/* Populate your dropdown links here */}
//                   {/* <Link
//                     to="/certifications"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Certification Page
//                   </Link>
//                   <hr className="my-2" /> */}
//                   <Link
//                     to="/certification/live-course-inquiry"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Search
//                   </Link>
//                   <hr className="my-2" />
//                   {/* <Link
//                     to="/certification/sasc"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Scrum Master+
//                   </Link>
//                   <Link
//                     to="/certification/saam"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Agile Mentor
//                   </Link>
//                   <Link
//                     to="/certification/saap"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Agile Practices
//                   </Link>
//                   <Link
//                     to="/certification/sapm"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     Project Manager
//                   </Link>
//                   <hr className="my-2" />
//                   <Link
//                     to="/corp/agiletraining"
//                     className="p-2 hover:bg-sky-800 hover:text-white rounded-md"
//                   >
//                     SAFe Courses
//                   </Link> */}

//                   {/* Add more links as needed */}
//                 </div>
//               )}
//             </li>
//             <button
//               onClick={toggleSidebar}
//               className="relative text-2xl hover:bg-white hover:text-sky-900 rounded-md"
//             >
//               <TiShoppingCart />
//               {itemCount > 0 && (
//                 <span className="absolute bg-orange-500 px-1 rounded-full top-1 -right-1 text-xs text-black font-semibold">
//                   {itemCount}
//                 </span>
//               )}
//             </button>
//             <h1 className="self-center">|</h1>
//           </ul>

//           {!isLoggedIn ? (
//             <>
//               <button
//                 onClick={openLoginModal}
//                 className="bg-white text-sky-900 py-0 px-4 rounded-lg hover:bg-sky-950 hover:text-white"
//               >
//                 Login
//               </button>
//               <button
//                 onClick={openModal}
//                 className="ease-in bg-white text-sky-900 py-0 px-4 ml-5 rounded-lg hover:bg-sky-950 hover:text-white"
//               >
//                 Sign-up
//               </button>
//             </>
//           ) : (
//             <div
//               className="flex items-center space-x-3"
//               ref={userMenuRef}
//               onMouseLeave={() => setShowUserMenu(false)}
//             >
//               <div
//                 className="flex flex-row justify-between items-center cursor-pointer"
//                 onMouseEnter={() => setShowUserMenu(true)}
//               >
//                 <div
//                   className={`${
//                     showUserMenu ? "underline" : ""
//                   } hover:underline p-2`}
//                 >
//                   {user.firstName + " " + user.lastName || "User"}
//                 </div>
//                 <img
//                   src={user.image || defaultPic}
//                   alt="user_pic"
//                   className="h-10 w-10 bg-slate-200 rounded-full"
//                 />
//               </div>

//               {/* User Menu Popup */}
//               {showUserMenu && (
//                 <div className="absolute top-16 right-2 py-2 px-2 w-48 bg-white rounded-md shadow-xl z-50">
//                   <Link
//                     to="/user/profile"
//                     className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
//                   >
//                     My Profile
//                   </Link>
//                   <Link
//                     to="/user/profile-change"
//                     className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
//                   >
//                     Change Email
//                   </Link>
//                   {isLoggedIn && user.role === "admin" && (
//                     <Link
//                       to="/admin/dashboard"
//                       className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
//                     >
//                       Admin Dashboard
//                     </Link>
//                   )}
//                   <hr className="my-2" />
//                   <button
//                     onClick={handleLogout}
//                     className="block w-full text-left px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//         </div>

//         {/* Small Screen Navbar */}
//         <div className="md:hidden flex flex-row" onClick={() => setNav(!nav)}>
//           {!nav ? (
//             <MenuIcon className="w-5 text-white right-3 mr-6" />
//           ) : (
//             <MenuOpenIcon className="w-5 text-white right-3 mr-6" />
//           )}
//         </div>

//         <ul
//           className={
//             !nav
//               ? "hidden"
//               : "fixed top-20 inset-x-0 bg-sky-950 z-50 text-white text-xl flex flex-col items-center justify-center space-y-6 pt-4 h-screen w-screen px-5"
//           }
//         >
//           <li
//             className="w-full text-center"
//             onClick={(e) => {
//               e.stopPropagation();
//               setShowMobileDropdown(!showMobileDropdown);
//             }}
//           >
//             <span className="cursor-pointer">Corporate Services</span>
//           </li>
//           {showMobileDropdown && (
//             <div className="py-1 px-2 w-full bg-white rounded-md shadow-xl z-auto flex flex-col justify-center items-center">
//               <Link
//                 to="/corp"
//                 onClick={handleMobileMenuClose}
//                 className="py-2 text-sky-950"
//               >
//                 Corporate Services Home
//               </Link>
//               <Link
//                 to="/corp/agiletransformation"
//                 onClick={handleMobileMenuClose}
//                 className="py-2 text-sky-950"
//               >
//                 Agile Transformation
//               </Link>
//               <Link
//                 to="/corp/agilecoaching"
//                 onClick={handleMobileMenuClose}
//                 className="py-2 text-sky-950"
//               >
//                 Agile Coaching
//               </Link>
//               <Link
//                 to="/corp/agiletraining"
//                 onClick={handleMobileMenuClose}
//                 className="py-2 text-sky-950"
//               >
//                 Corporate Training
//               </Link>
//             </div>
//           )}

//           <li
//             className="w-full text-center"
//             onClick={(e) => {
//               e.stopPropagation(); // Prevents the mobile menu from closing
//               setShowCertDropdown(!showCertDropdown); // Toggle dropdown visibility
//             }}
//           >
//             <Link to="/certifications">Get Certified</Link>
//             {showCertDropdown && (
//               <div className="py-1 px-2 w-full bg-white rounded-md shadow-xl z-40 flex flex-col justify-center items-center">
//                 {/* Repeat the dropdown links here for mobile view */}
//                 <Link
//                   to="/certifications/cert1"
//                   onClick={handleMobileMenuClose} // You might want to close the mobile menu when a link is clicked
//                   className="py-2 text-sky-950"
//                 >
//                   Certification 1
//                 </Link>
//                 <Link
//                   to="/certifications/cert2"
//                   onClick={handleMobileMenuClose}
//                   className="py-2 text-sky-950"
//                 >
//                   Certification 2
//                 </Link>
//                 {/* Add more links as needed */}
//               </div>
//             )}
//           </li>
//           {/* Additional mobile menu items */}
//           {/* Conditional Rendering based on User Login Status */}
//           {!isLoggedIn ? (
//             <>
//               {/* Show Login and Sign-up for logged-out users */}
//               <li onClick={() => setNav(false)} className="w-full text-center">
//                 <button
//                   onClick={openLoginModal}
//                   className="bg-white text-sky-900 py-0 px-4 rounded-lg hover:bg-sky-950 hover:text-white"
//                 >
//                   Login
//                 </button>
//               </li>
//               <li onClick={() => setNav(false)} className="w-full text-center">
//                 <button
//                   onClick={openModal}
//                   className="ease-in bg-white text-sky-900 py-0 px-4 rounded-lg hover:bg-sky-950 hover:text-white"
//                 >
//                   Sign-up
//                 </button>
//               </li>
//             </>
//           ) : (
//             <>
//               {/* Show User Info for logged-in users */}
//               <li
//                 className=" flex justify-center items-center space-x-3 w-full"
//                 onClick={(e) => {
//                   e.stopPropagation(); // Stop event propagation here
//                   setShowMobileUserMenu(!showMobileUserMenu);
//                 }}
//               >
//                 <img
//                   src={user.image || defaultPic}
//                   alt="user_pic"
//                   className="h-10 w-10 bg-slate-200 rounded-full"
//                 />
//                 <span className="">
//                   {user.firstName + " " + user.lastName || "User"}
//                 </span>
//               </li>
//               {/* User Menu Popup */}
//               {showMobileUserMenu && (
//                 <div className="py-1 px-2 w-full bg-white rounded-md shadow-xl z-auto flex flex-col justify-center items-center">
//                   <Link
//                     to="/user/profile"
//                     className="block px-2 py-2 text-md text-gray-700 hover-bg-sky-800 hover-text-white rounded-lg"
//                   >
//                     my Profile
//                   </Link>
//                   <Link
//                     to="/user/profile-change"
//                     className="block px-2 py-2 text-md text-gray-700 hover-bg-sky-800 hover-text-white rounded-lg"
//                   >
//                     Change Email
//                   </Link>
//                   {isLoggedIn && user.role === "admin" && (
//                     <Link
//                       to="/admin/dashboard"
//                       className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
//                     >
//                       Admin Dashboard
//                     </Link>
//                   )}
//                   <button
//                     onClick={handleLogout}
//                     className="block w-full mt-10 sm:text-left px-2 py-2 text-md text-gray-700 hover-bg-sky-800 hover-text-white rounded-lg"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </>
//           )}
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Navbar;

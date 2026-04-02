import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import NavLogo from "../assets/salonglogolight.png";
import defaultPic from "../assets/user.png";
import { TiShoppingCart } from "react-icons/ti";
import { CartContext } from "./store/CartContext";

//This version has an issue with the desktop user dropdown menu.
//I like the user menu for the mobile portion however

const NavbarBackup2 = ({
  openModal,
  openLoginModal,
  openSidebar,
  className,
}) => {
  const [nav, setNav] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileDropdown, setShowMobileDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { cartItems, toggleSidebar } = useContext(CartContext);
  const [userData, setUserData] = useState({
    id: "",
    firstName: "",
    lastName: "",
    email: "",
    certPassed: "",
    certAttempted: "",
    image: "",
  });

  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        if (token && userId) {
          const response = await axios.get(`${apiBaseUrl}/user/${userId}`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          setUserData(response.data.user);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (localStorage.getItem("token")) {
      fetchUserData();
    }

    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUserData({});
    navigate("/");
  };

  const itemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <div className={`absolute top-0 left-0 w-screen h-auto z-30 ${className}`}>
      <div className="px-2 flex justify-between items-center w-full">
        <div className="flex items-center">
          <Link to="/">
            <img
              className="h-[70px] p-2 mt-2 md:h-[80px] md:ml-20 pl-6"
              src={NavLogo}
              alt="Logo"
            />
          </Link>
        </div>

        {/* Desktop Navbar */}
        <div className="hidden text-white md:flex md:pr-4 md:text-sm lg:text-lg">
          <ul className="space-x-4 :bg-black hidden md:flex md:space-x-2 md:mr-3">
            <li
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
              className="hover:bg-transparent hover:text-white"
            >
              <Link to="/corp">Corporate Services</Link>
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
            </li>
            <li>
              <Link to="/certifications">Get Certified</Link>
            </li>
            <button
              // onClick={openSidebar}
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

          {!userData.id ? (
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
              // onMouseLeave={() => setShowUserMenu(false)}
            >
              <div
                className="flex flex-row justify-between items-center cursor-pointer"
                // onMouseEnter={() => setShowUserMenu(true)}
              >
                <div
                  className="p-2 relative"
                  onMouseEnter={() => setShowUserMenu(true)}
                >
                  {userData.firstName + " " + userData.lastName || "User"}
                </div>
                <img
                  src={userData.image || defaultPic}
                  alt="user_pic"
                  className="h-8 w-8 bg-slate-200 rounded-full"
                />

                {/* User Menu Popup */}
                {showUserMenu && (
                  <div className="absolute top top-16 right-2 py-2 px-2 w-48 bg-white rounded-md shadow-xl z-50">
                    <Link
                      to="/user/profile"
                      className="block px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
                    >
                      User Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-2 py-2 text-md text-gray-700 hover:bg-sky-800 hover:text-white rounded-lg"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Small Screen Navbar */}
        <div
          className="md:hidden flex flex-row"
          onClick={() => {
            setNav(!nav);
            if (showMobileDropdown) {
              setShowMobileDropdown(false);
            }
          }}
        >
          {!nav ? (
            <MenuIcon className="w-5 text-white right-3 mr-6" />
          ) : (
            <MenuOpenIcon className="w-5 text-white right-3 mr-6" />
          )}
        </div>

        <ul
          className={
            !nav
              ? "hidden"
              : "fixed top-20 inset-x-0 bg-sky-950 z-50 text-white text-xl flex flex-col items-center justify-center space-y-6 pt-4 h-screen"
          }
        >
          <li className="w-full text-center">
            <span
              className="cursor-pointer"
              onClick={() => setShowMobileDropdown(!showMobileDropdown)}
            >
              Corporate Services
            </span>
            {showMobileDropdown && (
              <div className="flex flex-col items-center">
                <Link
                  to="/corp"
                  onClick={() => {
                    setNav(false);
                    setShowMobileDropdown(false);
                  }}
                  className="py-2"
                >
                  Corporate Services Home
                </Link>
                <Link
                  to="/corp/agiletransformation"
                  onClick={() => {
                    setNav(false);
                    setShowMobileDropdown(false);
                  }}
                  className="py-2"
                >
                  Agile Transformation
                </Link>
                <Link
                  to="/corp/agilecoaching"
                  onClick={() => {
                    setNav(false);
                    setShowMobileDropdown(false);
                  }}
                  className="py-2"
                >
                  Agile Coaching
                </Link>
                <Link
                  to="/corp/agiletraining"
                  onClick={() => {
                    setNav(false);
                    setShowMobileDropdown(false);
                  }}
                  className="py-2"
                >
                  Corporate Training
                </Link>
              </div>
            )}
          </li>
          <li onClick={() => setNav(false)} className="w-full text-center">
            <Link to="/certifications">Get Certified</Link>
          </li>
          {/* Additional mobile menu items */}
          {userData.id ? (
            // If the user is logged in, show the User Menu
            <li onClick={() => setNav(false)} className="w-full text-center">
              <div
                className="flex items-center space-x-3"
                ref={userMenuRef}
                onMouseLeave={() => setShowUserMenu(false)}
              >
                <div
                  className="flex flex-row w-full mx-5 justify-center items-center cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation(); // Stop event propagation here
                    setShowUserMenu(!showUserMenu);
                  }}
                >
                  <img
                    src={userData.image || defaultPic}
                    alt="user_pic"
                    className="h-10 w-10 bg-slate-200 rounded-full"
                  />
                  <div className="p-2">
                    {userData.firstName + " " + userData.lastName || "User"}
                  </div>
                </div>

                {/* User Menu Popup */}
                {showUserMenu && (
                  <div className=" py-1 px-2 w-full bg-white rounded-md shadow-xl z-auto">
                    <Link
                      to="/user/profile"
                      className="block px-2 py-2 text-md text-gray-700 hover-bg-sky-800 hover-text-white rounded-lg"
                    >
                      User Profile
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full mt-10 sm:text-left px-2 py-2 text-md text-gray-700 hover-bg-sky-800 hover-text-white rounded-lg"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </li>
          ) : (
            // If the user is not logged in, show Login and Sign-up buttons
            <>
              <li onClick={() => setNav(false)} className="w-full text-center">
                <button
                  onClick={openLoginModal}
                  className="bg-white text-sky-900 py-0 px-4 rounded-lg hover-bg-sky-950 hover-text-white"
                >
                  Login
                </button>
              </li>
              <li onClick={() => setNav(false)} className="w-full text-center">
                <button
                  onClick={openModal}
                  className="ease-in bg-white text-sky-900 py-0 px-4 rounded-lg hover-bg-sky-950 hover-text-white"
                >
                  Sign-up
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default NavbarBackup2;

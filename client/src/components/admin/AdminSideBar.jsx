import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiFileText,
  FiSettings,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi"; // Import icons

const Sidebar = () => {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  const [isProductOpen, setIsProductOpen] = useState(false);
  const toggleCourses = () => setIsCoursesOpen(!isCoursesOpen);
  const toggleUsers = () => setIsUsersOpen(!isUsersOpen);
  const toggleProducts = () => setIsProductOpen(!isProductOpen);

  return (
    <div className="h-full w-64 mt-20 bg-gray-800 text-white fixed">
      <div className="p-5 bg-gray-900">
        <h1 className="text-lg font-semibold ml-5">Admin Dashboard</h1>
      </div>
      <ul className="px-5 ml-5">
        <li className="mb-2 flex items-center">
          <FiHome className="mr-2" />
          <Link to="/admin/dashboard" className="block p-3">
            Dashboard
          </Link>
        </li>
        <li className="mb-2 flex items-center justify-between">
          <div className="flex items-center">
            <FiUsers className="mr-2" />
            <button onClick={toggleUsers} className="flex items-center p-0">
              Users
              {isUsersOpen ? (
                <FiChevronUp className="ml-2" />
              ) : (
                <FiChevronDown className="ml-2" />
              )}
            </button>
          </div>
        </li>
        {isUsersOpen && ( // Conditionally render submenu for users
          <>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/users" className="block">
                User List
              </Link>
            </li>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/assign-assessment" className="block">
                Assign Assessment
              </Link>
            </li>
          </>
        )}
        <li className="mb-2 flex items-center justify-between">
          <div className="flex items-center">
            <FiFileText className="mr-2" />
            <button onClick={toggleCourses} className="flex items-center p-0">
              Courses
              {isCoursesOpen ? (
                <FiChevronUp className="ml-2" />
              ) : (
                <FiChevronDown className="ml-2" />
              )}
            </button>
          </div>
        </li>
        {isCoursesOpen && ( // Conditionally render submenu for courses
          <>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/postcourse" className="block">
                Post Course
              </Link>
            </li>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/allcourses" className="block">
                View All Courses
              </Link>
            </li>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/course-enrollments" className="block">
                User Enrollment
              </Link>
            </li>
          </>
        )}
        <li className="mb-2 flex items-center justify-between">
          <div className="flex items-center">
            <FiFileText className="mr-2" />
            <button onClick={toggleProducts} className="flex items-center p-0">
              Products
              {isCoursesOpen ? (
                <FiChevronUp className="ml-2" />
              ) : (
                <FiChevronDown className="ml-2" />
              )}
            </button>
          </div>
        </li>
        {isProductOpen && ( // Conditionally render submenu for courses
          <>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/postproduct" className="block">
                Post Product
              </Link>
            </li>
            <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/customerPurchases" className="block">
                View Customer Purchases
              </Link>
            </li>
            {/* <li className="mb-2 pl-10 flex items-center">
              <Link to="/admin/dashboard/course-enrollments" className="block">
                User Enrollment
              </Link>
            </li> */}
          </>
        )}
        <li className="mb-2 flex items-center">
          <FiSettings className="mr-2" />
          <Link to="/admin/settings" className="block p-3">
            Settings
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;

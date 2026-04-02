import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiHome,
  FiUsers,
  FiFileText,
  FiSettings,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";
import { PiExam, PiShoppingBagOpenFill } from "react-icons/pi";
import { BiCertification } from "react-icons/bi";

const ProfileMenu = () => {
  const [isCoursesOpen, setIsCoursesOpen] = useState(false);
  const [isUsersOpen, setIsUsersOpen] = useState(false);
  //   const [isAssessmentsOpen, setIsAssessmentsOpen] = useState(false);
  const toggleCourses = () => setIsCoursesOpen(!isCoursesOpen);
  const toggleUsers = () => setIsUsersOpen(!isUsersOpen);
  //   const toggleAssessments = () => setIsAssessmentsOpen(!isAssessmentsOpen);

  return (
    <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl min-h-fit w-72 mt-16 ml-14 pb-5 sm:ml-40 text-white text-lg shadow-lg">
      <h2 className="flex justify-center pt-2 text-xl font-semibold mb-2">
        Your Items
      </h2>
      <ul className="px-5 ml-5">
        {/* <li className="flex items-center justify-between">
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
        {isUsersOpen && (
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
        )} */}
        <li className=" flex items-center">
          <PiShoppingBagOpenFill />
          <Link to="/user/purchases" className="block ml-2">
            Purchases
          </Link>
        </li>
        <li className=" flex items-center">
          <PiExam className="" />
          <Link to="/user/assessments" className="block ml-2">
            Assessments
          </Link>
        </li>
        <li className=" flex items-center">
          <PiExam className="" />
          <Link to="/user/study-guides" className="block ml-2">
            Study guides
          </Link>
        </li>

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
              <Link to="/user/courses/live-class" className="block">
                Live Class
              </Link>
            </li>
            {/* <li className="mb-2 pl-10 flex items-center">
              <Link to="courses/online" className="block">
                Online Course
              </Link>
            </li> */}
          </>
        )}
        {/* <li className="mb-2 flex items-center justify-between">
          <div className="flex items-center">
            <FiFileText className="mr-2" />
            <button
              onClick={toggleAssessments}
              className="flex items-center p-0"
            >
              Assessments
              {isAssessmentsOpen ? (
                <FiChevronUp className="ml-2" />
              ) : (
                <FiChevronDown className="ml-2" />
              )}
            </button>
          </div>
        </li>
        {isAssessmentsOpen && ( // Conditionally render submenu for courses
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
          </>
        )} */}

        {/* <li className=" flex items-center">
          <FiSettings className="mr-2" />
          <Link to="/admin/settings" className="block">
            Settings
          </Link>
        </li> */}
      </ul>
    </div>
  );
};

export default ProfileMenu;

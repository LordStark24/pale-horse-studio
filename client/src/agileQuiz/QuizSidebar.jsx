import React from "react";
import logo from "../assets/StarkAgile.png";
import { Link } from "react-router-dom";

const QuizSidebar = () => {
  return (
    <div className="sidebar h-screen flex flex-col justify-between p-4 w-[175px] bg-[#13517D] shadow-xl ">
      <div className="logo">
        <img src={logo} alt="Logo" className="w-full" />
      </div>
      <div className="flex flex-col text-white md:flex  md:pr-4 md:text-sm lg:text-lg">
        <ul className="space-x-4 :bg-black hidden md:flex md:space-x-2 ">
          <li className="relative inline-block  hover:block">
            <div className="relative inline-block  hover:block"></div>
          </li>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/agiletransformation">Agile Transformation</Link>
          </li>
          <li>
            <Link to="/agilecoaching">Agile Coaching</Link>
          </li>
          <li>
            <Link to="/agiletraining">Agile Training</Link>
          </li>

          {/* <li>
              <Link to="/skills">Skills Development</Link>
            </li> */}
          {/* <li>
              <span className="pr-1">
                <PhoneIcon />
              </span>
              1 (800) 421-6864
            </li> */}
        </ul>
        {/* <ProfileMenu /> */}
      </div>
    </div>
  );
};

export default QuizSidebar;

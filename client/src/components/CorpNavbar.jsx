import { useState } from "react";
import { Link } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import NavLogo from "../assets/darklogo.png";

const CorpNavbar = () => {
  const [nav, setNav] = useState(false);
  const handleClick = () => setNav(!nav);

  return (
    <div className="absolute top-0 left-0 bg-gradient-to-bl bg-white shadow-lg w-screen h-14 z-50">
      <div className="px-2 flex justify-between items-center w-full h-full ">
        <div className="flex items-center">
          <Link to="/">
            <img
              className="py-4 mt-2 md:h-[80px] md:ml-20 pl-6 "
              src={NavLogo}
              alt="Logo"
            />
          </Link>
        </div>

        <div className="hidden text-sky-950 md:flex  md:pr-4 md:text-sm lg:text-lg">
          <ul className="space-x-4 :bg-black hidden md:flex md:space-x-2 ">
            <li className="relative inline-block  hover:block">
              <div className="relative inline-block hover:block"></div>
            </li>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/corp">Corporate Services</Link>
            </li>
            <li>
              <Link to="/corp/agiletransformation">Agile Transformation</Link>
            </li>
            <li>
              <Link to="/corp/agilecoaching">Agile Coaching</Link>
            </li>
            <li>
              <Link to="/corp/agiletraining">Agile Training</Link>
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
          {/* <ProfileMenu/> */}
        </div>
        <div className="flex md:hidden flex-row" onClick={handleClick}>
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
              : "absolute bg-sky-950 rounded-xl top-14 right-0 text-center items-center justify-center pr-4 pl-2 py-2 mr-4 mt-2 w-1/2 "
          }
        >
          <li
            onClick={handleClick}
            className=" border-b-2 bg-gradient-to-tr from-[#13517D] to-sky-400 m-1 text-white rounded-xl w-full my-2"
          >
            <Link to="/">Home</Link>
          </li>
          <li
            onClick={handleClick}
            className="border-b-2 bg-gradient-to-tr from-[#13517D] to-sky-400 m-1 text-white rounded-xl w-full my-2"
          >
            <Link to="/corp/agiletransformation">Agile Transformation</Link>
          </li>
          <li
            onClick={handleClick}
            className="border-b-2 bg-gradient-to-tr from-[#13517D] to-sky-400 m-1 text-white rounded-xl w-full my-2"
          >
            <Link to="/corp/agilecoaching">Agile Coaching</Link>
          </li>
          <li
            onClick={handleClick}
            className="border-b-2 bg-gradient-to-tr from-[#13517D] to-sky-400 m-1 text-white rounded-xl w-full my-2"
          >
            <Link to="/corp/agiletraining">Agile Training</Link>
          </li>
          {/* <li className="border-b-2 bg-[#13517D] m-1 text-white border-zinc-300 w-full">
            <Link to="/skills">Skills Development</Link>
          </li> */}
        </ul>
      </div>
    </div>
  );
};

export default CorpNavbar;

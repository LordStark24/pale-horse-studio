import { Link } from "react-router-dom";

const ProfileNavbar = () => {
  return (
    <div className="p-6">
      <ul className="flex space-x-4 text-center ">
        <li>
          <Link
            to="/"
            className="px-4 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/user/overview"
            className="px-2 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Profile
          </Link>
        </li>
        <li>
          <Link
            to="/user/jobsearch"
            className="px-2 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Job Board
          </Link>
        </li>
        <li>
          <Link
            to="/user/videoprofile"
            className="px-2 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Video Profile
          </Link>
        </li>
        <li>
          <Link
            to="/user/messagecenter"
            className="px-2 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Messages
          </Link>
        </li>

        <li>
          <Link
            to="/user/referencecenter"
            className="px-4 py-2 rounded bg-white text-black hover:bg-blue-900 hover:text-white transition"
          >
            Reference Center
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default ProfileNavbar;

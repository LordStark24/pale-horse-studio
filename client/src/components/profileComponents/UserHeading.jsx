import React, { useContext } from "react";
import Avatar from "./Avatar";
import triangle3 from "../../assets/hex/sagrad02.png";
import triangle1 from "../../assets/hex/safill01.png";
import defaultPic from "../../assets/user.png";
import { AuthContext } from "../../components/shared/auth-context";

const UserHeading = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex w-full">
      <div className="absolute overflow-hidden bg-gradient-to-tr from-slate-900 to-slate-500  left-0 top-0 flex flex-col h-[250px] w-full">
        {/* Your banner code */}
        <div className="">
          <img
            src={triangle3}
            alt="main_img"
            className="relative left-[800px] md:left-[1200px] z-10 -scale-75 -top-5 opacity-30 "
          />
        </div>
        <div className="">
          <img
            src={triangle1}
            alt="main_img"
            className="relative mt-1 z-5 ] "
          />
        </div>
      </div>
      <div className="relative flex flex-row left-10 sm:left-48 top-24 ">
        <div className="flex flex-2 mt-16 justify-center items-center ">
          <Avatar
            imageUrl={user?.image || defaultPic}
            className={"w-32  bg-gray-300"}
          />
        </div>
        <div className="flex-1 text-left w-full h-full ml-5">
          <h1 className="text-3xl sm:text-5xl text-white mt-28 sm:mt-24 ">
            {user?.firstName + " " + user?.lastName}
            <span className="text-xl text-gray-400 ">
              {/* your additional titles, or maybe pull it from userData */}
            </span>
          </h1>

          <div className="flex flex-row">
            <div className="flex flex-1 flex-col mr-10 pr-5">
              <h3 className="mt-2 sm:mt-5 text-lg sm:text-3xl">
                {user?.email}
              </h3>
              <h2 className="text-xl mt-2 ">{user?.address}</h2>
            </div>
            <div className=" mt-10"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHeading;

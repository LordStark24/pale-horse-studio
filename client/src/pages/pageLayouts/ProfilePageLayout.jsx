import { Outlet } from "react-router-dom";
import ScrollToTop from "../../components/ScrollToTop";
import UserHeading from "../../components/profileComponents/UserHeading";
import UserProfileInfo from "../../components/UserProfileInfo";
import ProfileMenu from "./ProfileMenu";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const ProfilePageLayout = () => {
  return (
    <div className="flex flex-col">
      <ScrollToTop />
      <Navbar />
      <UserHeading />
      <UserProfileInfo />
      <div className="flex flex-col sm:flex-row">
        <div className="flex w-full sm:w-1/3 mb-5">
          {" "}
          {/* Adjust this to `w-1/3` to make it take up 1/3 of the space */}
          <ProfileMenu />
        </div>
        <div className="flex-grow md:mr-40">
          {" "}
          {/* This makes the Outlet take the remaining space */}
          <Outlet />
        </div>
      </div>
      <Footer
        className={"bg-black sm:bg-gradient-to-tr from-slate-900 to-slate-400"}
      />
    </div>
  );
};

export default ProfilePageLayout;

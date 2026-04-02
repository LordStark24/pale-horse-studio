import { Outlet } from "react-router-dom";
import { UserInfoProvider } from "../../components/admin/userInfo/userInfoContext";
import ScrollToTop from "../../components/ScrollToTop";
import AdminSideBar from "../../components/admin/AdminSideBar";
import Navbar from "../../components/Navbar";

const DashboardLayout = () => {
  return (
    <UserInfoProvider>
      <div className="flex flex-row">
        <ScrollToTop />
        <div className="">
          <AdminSideBar />
        </div>
        <div className="flex-1 ml-64 min-h-screen w-screen">
          <Navbar className={"bg-black "} />
          <div className="p-4">
            <Outlet />
          </div>
        </div>
      </div>
    </UserInfoProvider>
  );
};

export default DashboardLayout;

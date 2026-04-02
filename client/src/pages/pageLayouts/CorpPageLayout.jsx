import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Login from "../../components/forms/Login";
import Register from "../../components/forms/Register";
import Footer from "../../components/Footer";
import Sidebar from "../../components/store/Cart";

const CorpPageLayout = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div>
      <Navbar
        openModal={() => setIsModalOpen(true)}
        openLoginModal={() => setIsLoginModalOpen(true)}
        openSidebar={() => setIsSidebarOpen(true)}
        className={"bg-black sm:bg-transparent"}
      />
      <Outlet />
      <Sidebar
        isOpen={isSidebarOpen}
        closeSidebar={() => setIsSidebarOpen(false)}
        openSidebar={() => setIsSidebarOpen(true)}
      />
      <Register
        isModalOpen={isModalOpen}
        closeModal={() => setIsModalOpen(false)}
        switchToLogin={() => {
          setIsModalOpen(false);
          setIsLoginModalOpen(true);
        }}
      />
      <Login
        isLoginModalOpen={isLoginModalOpen}
        closeLoginModal={() => setIsLoginModalOpen(false)}
        switchToRegister={() => {
          setIsLoginModalOpen(false);
          setIsModalOpen(true);
        }}
      />
      <Footer
        className={"bg-black sm:bg-gradient-to-tr from-[#13517D] to-sky-400"}
      />
    </div>
  );
};
export default CorpPageLayout;

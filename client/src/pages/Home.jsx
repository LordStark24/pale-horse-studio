import { useState, useEffect, useContext } from "react";
import { useLocation } from "react-router-dom";
import Hero1 from "../components/hero/Hero1";
import UdemyAdd from "../components/UdemyAdd";

import SafeCertificationScroll from "../components/pageSections/SafeCertificationScroll";
import SaCertificationScroll from "../components/pageSections/SaCertificationScroll";
import Login from "../components/forms/Login";
import Register from "../components/forms/Register";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Sidebar from "../components/store/Cart";
import ServiceCards from "../components/pageSections/ServiceCards";
import CertBanner from "../components/pageSections/CertBanner";
import PSMAppAdd from "../components/PSMAppAdd";
import PSPOBannerAd from "../components/PSPOBannerAd";
import CourseView from "./ProductList";
import ProductList from "./ProductList";

function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const showLogin = queryParams.get("login");

    if (showLogin === "true") {
      setIsLoginModalOpen(true);
    }
  }, [location]);

  return (
    <div className="flex flex-col w-full">
      <Navbar
        openModal={() => setIsModalOpen(true)}
        openLoginModal={() => setIsLoginModalOpen(true)}
        openSidebar={() => setIsSidebarOpen(true)}
      />
      <Hero1 />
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
      <ProductList />
      <Footer className={"bg-slate-800"} />
    </div>
  );
}

export default Home;

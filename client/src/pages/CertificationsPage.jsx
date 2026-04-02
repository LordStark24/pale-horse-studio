import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import CertHero from "../components/certHero/CertHero";
import sasc from "../assets/hex/SASC1.png";
import saap from "../assets/hex/SAAP1.png";
import saam from "../assets/hex/SAAM1.png";
import sapm from "../assets/hex/SAPM1.png";
import Login from "../components/forms/Login";
import Register from "../components/forms/Register";
import LeftSection from "../components/pageSections/LeftSection";
import RightSection from "../components/pageSections/RightSection";
import SafeCertificationScroll from "../components/pageSections/SafeCertificationScroll";
import CertBanner from "../components/pageSections/CertBanner";
import SafeScroll from "../components/main/SafeScroll";
import SafeReverseScroll from "../components/main/SafeReverseScroll";
import Sidebar from "../components/store/Cart";
import Footer from "../components/Footer";

const CertificationsPage = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="">
      <Navbar
        openModal={() => setIsModalOpen(true)}
        openLoginModal={() => setIsLoginModalOpen(true)}
        openSidebar={() => setIsSidebarOpen(true)}
      />
      <CertHero />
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
      <CertBanner
        title="Be Job-Ready. Be Stark Agile Certified."
        description="Our certifications are rooted in the core values, principles,
        frameworks, and methodologies of globally recognized delivery methods.
        Enhanced with job role-specific accountabilities and industry-standard
        practices, we ensure you're equipped to excel in every facet of your
        role from day one."
        tagLine="Which certification is right for you?"
      />
      <div className="flex flex-row flex-wrap lg:flex-nowrap">
        <LeftSection
          image={sasc}
          titleText={"Scrum Master+"}
          infoText={
            "Achieve Mastery in Scrum: Complete Our Scrum Master+ Assessment, Built on the Foundations of the Scrum Framework and Augmented with Industry Best Practices for Product and Project Roles."
          }
          link={"/certification/sasc"}
          className={"bg-gradient-to-tl from-sky-700 to-sky-500"}
        />
        <RightSection
          image={saap}
          titleText={"Agile Practices"}
          infoText={
            "Boost your professional portfolio by demonstrating your expertise and comprehensive understanding of industry-recognized Agile practices through this leading certification.                     "
          }
          link={"/certification/saap"}
          className={"bg-gradient-to-tr from-sky-700 to-sky-500"}
        />
      </div>

      <div className="flex flex-row-reverse flex-wrap lg:flex-nowrap">
        <RightSection
          image={sapm}
          titleText={"Project Management"}
          infoText={
            "Elevating your career in project management is a significant step towards professional growth and success. "
          }
          link={"/certification/sapm"}
          className={"bg-gradient-to-br from-sky-700 to-sky-500"}
        />
        <LeftSection
          image={saam}
          titleText={"Agile Mentor"}
          infoText={
            "Achieve Mastery in Scrum: Complete Our Scrum Master+ Assessment, Built on the Foundations of the Scrum Framework and Augmented with Industry Best Practices for Product and Project Roles."
          }
          link={"/certification/saam"}
          className={"bg-gradient-to-bl from-sky-700 to-sky-500"}
        />
      </div>
      <Link to="/corp/agiletraining">
        <CertBanner
          title="Scale-Up your Certification with SAFe!"
          description="Stark Agile empowers you with the expertise and certification essential for thriving in a Scaled Agile Environment"
          tagLine="Explore Our Corporate and Private Course Selections Today!"
        />
        <SafeScroll />
        <div className="hidden md:block">
          <SafeReverseScroll />
        </div>
      </Link>
      <Footer className={"bg-gradient-to-tr from-[#13517D] to-sky-400"} />
    </div>
  );
};
export default CertificationsPage;

import { useLocation } from "react-router-dom";
import CertViewerController from "../../components/certComponents/CertViewerController";
import Navbar from "../../components/Navbar";

const PDFviewerPage = () => {
  const location = useLocation();
  const { firstName, lastName, course, date, certNum, courseName } =
    location.state || {};

  return (
    <div className="">
      <Navbar
        className={"bg-gradient-to-bl from-[#13517D] to-sky-400 shadow-md"}
      />
      <CertViewerController
        firstName={firstName}
        lastName={lastName}
        course={course}
        date={date}
        courseName={courseName}
        certNum={certNum}
      />
      {/* Other components */}
    </div>
  );
};
export default PDFviewerPage;

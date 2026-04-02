import React, { useState, useEffect } from "react";
import { PDFViewer } from "@react-pdf/renderer";
import CertModel from "./CertModel";

const CertViewerController = ({
  firstName,
  lastName,
  course,
  date,
  certNum,
  courseName,
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      // Simple check based on screen width
      setIsMobile(window.innerWidth < 600);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => {
      window.removeEventListener("resize", checkIfMobile);
    };
  }, []);

  return (
    <div>
      {isMobile ? (
        <div className="mt-40">
          <p className="px-5 text-lg font-semibold flex justify-center items-center">
            PDF preview is not available on mobile. Please try to access on a
            larger device.
          </p>
        </div>
      ) : (
        <PDFViewer style={{ width: "100%", height: "95vh", marginTop: "80px" }}>
          <CertModel
            firstName={firstName}
            lastName={lastName}
            course={course}
            date={date}
            certNum={certNum}
            courseName={courseName}
          />
        </PDFViewer>
      )}
    </div>
  );
};

export default CertViewerController;

import React from "react";
import { PDFDownloadLink } from "@react-pdf/renderer";
import TestCert from "../components/TestCert";

const DownloadPDF = () => {
  return (
    <div>
      <PDFDownloadLink document={<TestCert />} fileName="example.pdf">
        {({ blob, url, loading, error }) =>
          loading ? "Loading document..." : "Download now!"
        }
      </PDFDownloadLink>
    </div>
  );
};

export default DownloadPDF;

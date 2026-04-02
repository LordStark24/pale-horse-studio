import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import Navbar from "../Navbar";

const EmailVerification = () => {
  const { token } = useParams();
  const [verificationStatus, setVerificationStatus] = useState(
    "Verifying your email, please wait..."
  );
  const navigate = useNavigate();

  useEffect(() => {
    // Start the verification with an initial attempt count of 1
    verifyEmailToken(token, 1);
  }, [token]);

  const verifyEmailToken = async (token, attempt) => {
    try {
      await axios.get(`${apiBaseUrl}/customer/verify-email/${token}`);
      console.log("Token received from url:", token);

      setVerificationStatus("Email successfully verified! You can now log in.");
      setTimeout(() => navigate("/?login=true"), 2000);
    } catch (error) {
      console.log("Verification attempt failed", attempt); // Corrected to log a meaningful message
      if (attempt < 3) {
        // Retry up to 3 times, incrementing the attempt count
        setTimeout(() => verifyEmailToken(token, attempt + 1), 2000);
      } else {
        // After 3 attempts, show the error
        setVerificationStatus(
          "Failed to verify email. The link may be expired or invalid."
        );
      }
    }
  };

  return (
    <>
      <Navbar className={"bg-black"} />
      <div className="flex flex-col h-[75vh] items-center justify-center">
        <h2 className="text-lg font-semibold">Email Verification</h2>
        <p>{verificationStatus}</p>
      </div>
    </>
  );
};

export default EmailVerification;

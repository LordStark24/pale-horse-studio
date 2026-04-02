import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import Navbar from "../Navbar";

const EmailChangeVerification = () => {
  const { token } = useParams();
  const [verificationStatus, setVerificationStatus] = useState(
    "Verifying your email, please wait..."
  );
  const navigate = useNavigate();

  const updateEmail = async (userId, newEmail) => {
    try {
      await axios.post(`${apiBaseUrl}/users/update-email`, {
        userId,
        newEmail,
      });
      setVerificationStatus("Email successfully updated! You can now log in.");
      setTimeout(() => navigate("/?login=true"), 2000);
    } catch (error) {
      setVerificationStatus("Failed to update email. Please try again later.");
    }
  };

  const verifyEmailToken = async (token, attempt = 1) => {
    try {
      const response = await axios.get(
        `${apiBaseUrl}/users/verify-changed-email-token/${token}`
      );
      // Assuming response contains userId and newEmailRequested
      const { userId, newEmailRequested } = response.data;
      updateEmail(userId, newEmailRequested);
    } catch (error) {
      if (attempt <= 3) {
        // Retry up to 3 times
        setTimeout(() => verifyEmailToken(token, attempt + 1), 2000);
      } else {
        // After 3 attempts, show the error
        setVerificationStatus(
          "Failed to verify email. The link may be expired or invalid."
        );
      }
    }
  };

  useEffect(() => {
    verifyEmailToken(token);
  }, [token]);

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

export default EmailChangeVerification;

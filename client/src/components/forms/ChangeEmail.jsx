import React, { useState, useContext } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../../components/shared/auth-context";
import { useNavigate } from "react-router-dom";
import RowForm from "../registration/RowForm";
import logo from "../../assets/salogoshort.png";
import Navbar from "../Navbar";

const ChangeEmail = () => {
  const [userData, setUserData] = useState({ email: "" });
  const [emailError, setEmailError] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);
  const userId = user?.userId;

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    // Email validation
    if (name === "email") {
      if (!isValidEmail(value)) {
        setEmailError("Invalid email format");
      } else {
        setEmailError("");
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email } = userData;

    try {
      const response = await axios.post(
        `${apiBaseUrl}/users/email-change-request/${userId}`,
        { newEmail: email },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Handle response here
      navigate("/email-verification-pending");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to change email");
    }
  };

  // Helper function to validate email format
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  return (
    <div className="absolute z-50 top-0 left-0 w-full flex bg-black items-center justify-center h-screen">
      <Navbar />
      <form
        onSubmit={handleSubmit}
        className="relative w-full sm:w-2/3 lg:w-1/4 max-w-4xl border-slate-400 border-2 overflow-hidden bg-gradient-to-tr from-sky-950 to-sky-400 text-white rounded-md shadow-md p-8 m-4"
      >
        <button
          type="button"
          className="absolute top-4 right-4 text-xl text-white bg-transparent hover:bg-slate-600 rounded-full p-1"
          onClick={() => navigate(-1)}
        >
          &times;
        </button>
        <div className="flex justify-center">
          <img src={logo} alt="logo" className="block mb-2 h-20 px-3" />
        </div>
        <div className="flex justify-center flex-col text-center">
          <h4 className="text-2xl ">Update Profile Information</h4>
          <p className="text-md text-orange-300 mt-2 mb-2">
            Your updated email address will become your new login email.
          </p>
        </div>

        <div className="flex flex-col">
          <RowForm
            type="email"
            name="email"
            placeholder="Please enter your new email address"
            value={userData.email}
            onChange={handleFieldChange}
            required
          />
        </div>
        {emailError && (
          <p className="text-orange-400 text-lg text-center italic">
            {emailError}
          </p>
        )}
        <h2 className="mt-1 text-center">
          After updating your email, you will be logged out and required to
          validate your new email address.
        </h2>
        <button
          type="submit"
          className="mt-5 p-2 font-semibold bg-gradient-to-tr from-sky-700 to-sky-300 text-white rounded-md w-full"
          disabled={!!emailError}
        >
          Update Profile
        </button>
        <div className="flex flex-col items-center justify-center text-center mt-2">
          <p className="mt-1 text-sm">Any issues please email support</p>
          <a
            href="mailto:inquire@starkagile.com"
            className="text-sm text-orange-400 hover:text-orange-200"
          >
            Email Support
          </a>
        </div>
      </form>
    </div>
  );
};

export default ChangeEmail;

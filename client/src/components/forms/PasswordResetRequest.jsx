import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import RowForm from "../registration/RowForm";
import logo from "../../assets/salogoshort.png";
import Navbar from "../Navbar";

const PasswordResetRequest = () => {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [successMessage, setSuccessMessage] = useState(""); // Success message state

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError(""); // Clear any existing errors
    setSuccessMessage(""); // Clear any existing success messages

    try {
      const response = await Axios.post(
        `${apiBaseUrl}/users/request-reset`,
        { email },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        // Password reset email sent successfully
        setSuccessMessage(
          "Password reset email sent successfully. Please check your inbox."
        );
        // Redirect to confirmation page after a delay
        setTimeout(() => navigate("/password-confirmation"), 3000); // 3-second delay
      }
    } catch (error) {
      if (error.response) {
        // The request was made and the server responded with a status code that falls out of the range of 2xx
        setEmailError(error.response.data.message || "Password Reset Failed");
      } else {
        setEmailError("An error occurred. Please try again later.");
      }
      console.error("Error:", error);
    }
  };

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
          <h4 className="text-2xl ">Password Reset</h4>
          <p className="text-md mt-2 mb-5">
            Enter your email to initiate the password reset. A link will be
            emailed to you to reset your password.
          </p>
        </div>

        <div className="flex flex-col">
          <RowForm
            type="email"
            name="email"
            placeholder="Please enter your email" // Corrected placeholder text
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        {emailError && (
          <p className="text-orange-400 text-lg text-center italic">
            {emailError}
          </p>
        )}
        {successMessage && (
          <p className="text-green-400 text-lg text-center italic">
            {successMessage}
          </p>
        )}
        <button
          type="submit"
          className="mt-5 p-2 bg-gradient-to-tr from-sky-700 to-sky-300 hover:bg-sky-900 text-white rounded-md w-full"
          disabled={!!emailError || !email}
        >
          Initiate Password Reset
        </button>
        <div className="flex flex-col text-center mt-5">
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

export default PasswordResetRequest;

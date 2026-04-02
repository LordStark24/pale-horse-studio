import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Axios from "axios";
import Navbar from "../Navbar";
import logo from "../../assets/salogoshort.png";
// Import PasswordRules if you want to display the password criteria visually
import PasswordRules from "../utils/PasswordRules";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const { token } = useParams(); // Get the token from the URL params
  const navigate = useNavigate();

  // Validate password criteria
  const validatePasswordCriteria = (password) => {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!regex.test(password)) {
      setError("Password must meet the specified conditions.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Ensure newPassword meets criteria before checking if they match
    if (!validatePasswordCriteria(newPassword)) return;

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const response = await Axios.post(
        `${apiBaseUrl}/users/reset-password/${token}`,
        { newPassword, token: token },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.status === 200) {
        setSuccess("Your password has been successfully reset.");
        setTimeout(() => navigate("/?login=true"), 3000); // Adjust as needed
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "An error occurred. Please try again later."
      );
      console.error("Error:", error);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-black">
      <Navbar />
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md p-8 space-y-6 bg-gradient-to-tr from-sky-950 to-sky-400 text-white rounded-md shadow-md"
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
        <h2 className="text-2xl font-bold text-center">Set New Password</h2>
        <div className="space-y-4">
          <input
            type="password"
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          />
          <input
            type="password"
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full px-3 py-2 leading-tight text-gray-700 border rounded shadow appearance-none focus:outline-none focus:shadow-outline"
          />
        </div>
        <PasswordRules password={newPassword} />{" "}
        {error && (
          <p className="text-center text-orange-600 bg-black bg-opacity-30 rounded-md">
            {error}
          </p>
        )}
        {success && <p className="text-green-500">{success}</p>}
        <button
          type="submit"
          className="mt-5 p-2 font-semibold bg-gradient-to-tr from-sky-700 to-sky-300 text-white rounded-md w-full"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
};

export default ResetPassword;

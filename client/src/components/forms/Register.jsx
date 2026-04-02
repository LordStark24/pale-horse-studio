import React, { useState } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { useNavigate } from "react-router-dom";
import RowForm from "../registration/RowForm";
import PasswordRules from "../utils/PasswordRules";
import logo from "../../assets/logo/LogoHat.png";

// Helper to post form data to backend using Axios
const postFormData = async (userData) => {
  try {
    const response = await axios.post(
      `${apiBaseUrl}/customer/register`,
      userData
    );
    return response.data; // Axios automatically handles JSON conversion
  } catch (error) {
    // Accessing the error message from Axios response
    const errorMessage = error.response?.data?.message || error.message;
    throw new Error(errorMessage);
  }
};

const Register = ({ isModalOpen, closeModal, switchToLogin }) => {
  const navigate = useNavigate();

  // State for the form fields
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // State for error messages
  const [error, setError] = useState("");

  // Handles updating the state for most inputs
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Validate the passwords match
  const validatePasswords = () => {
    if (user.password !== user.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }
    setError("");
    return true;
  };

  const validatePasswordCriteria = () => {
    const password = user.password;
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    // This regex checks for at least 8 characters, one uppercase, one lowercase, one number, and one special character
    if (!regex.test(password)) {
      setError("Password must meet above conditions.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Check both passwords match and meet criteria before proceeding
    if (!validatePasswords() || !validatePasswordCriteria()) return;

    try {
      const response = await postFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        password: user.password,
      });

      // Reset the form fields
      setUser({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Navigate upon successful registration
      navigate("/validation");
    } catch (error) {
      setError(error.message);
      console.log(error);
    }
  };

  if (!isModalOpen) return null;

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // Always prevent the default action to stop form submission

      // Perform the validations explicitly here
      const passwordsMatch = validatePasswords();
      const passwordCriteriaMet = validatePasswordCriteria();

      // Only call handleSubmit if both validations pass
      if (passwordsMatch && passwordCriteriaMet) {
        handleSubmit(e);
      }
    }
  };

  const resetForm = () => {
    setUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    });
    setError("");
  };

  return (
    <div className="absolute z-50 top-0 left-0 w-full flex bg-black bg-opacity-80 items-center justify-center h-[100vh]">
      <form
        onSubmit={handleSubmit}
        className="relative w-full sm:w-2/3 lg:w-1/2  max-w-4xl border-slate-400 border-2 overflow-hidden bg-gradient-to-tr from-slate-900 to-slate-500 text-white rounded-md shadow-md p-8 m-12"
      >
        <div className="relative flex flex-col z-10">
          <button
            onClick={() => {
              closeModal();
              resetForm();
            }}
            className="absolute -top-8 -left-6 text-xl text-white bg-transparent hover:bg-transparent"
          >
            x
          </button>
          <div className="flex justify-center">
            <img src={logo} alt="" className="block mb-2 h-20 px-3 scale-110" />
          </div>
          <div className="flex justify-center">
            <h4 className="text-2xl mb-4">Registration Form</h4>
          </div>
          <div className="flex flex-row">
            <div className="flex flex-1 flex-col">
              <RowForm
                type="text"
                fieldLabel="First Name"
                name="firstName"
                placeHolderText="First Name"
                value={user.firstName}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />
              <RowForm
                type="text"
                fieldLabel="Last Name"
                name="lastName"
                placeHolderText="Last Name"
                value={user.lastName}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />
              <RowForm
                type="email"
                fieldLabel="Email"
                name="email"
                placeHolderText="Email"
                value={user.email}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />
              <RowForm
                type="password"
                fieldLabel="Password"
                name="password"
                placeHolderText="Create Password"
                value={user.password}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />

              <RowForm
                type="password"
                fieldLabel="Confirm Password"
                name="confirmPassword"
                placeHolderText="Confirm Password"
                value={user.confirmPassword}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
              />
            </div>
            <div className="flex flex-col justify-center pl-5">
              <PasswordRules password={user.password} />
              {error && (
                <p className="text-center text-orange-600 bg-black bg-opacity-30 rounded-md">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="mt-3 p-2 bg-gray-600 hover:bg-gradient-to-tr from-slate-600 to-slate-400  text-white rounded-md w-full"
              >
                Submit
              </button>
              <div className="text-center mt-2">
                <p>
                  Already a member?
                  <button
                    onClick={switchToLogin}
                    className="ml-2 text-orange-300 bg-transparent"
                  >
                    Login!
                  </button>
                </p>
                <p className="text-xs mt-2">
                  By creating an account you are agreeing to our
                  <button
                    type="button" // Ensure this is explicitly a button to avoid form submission
                    onClick={() => navigate("/terms")} // Use the navigate function here
                    className="ml-1 text-orange-300 bg-transparent"
                  >
                    Terms & Conditions
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Register;

import React, { useState, useContext } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../components/shared/auth-context";
import RowForm from "../registration/RowForm";
import logo from "../../assets/logo/LogoHat.png";
import Spinner from "../../components/shared/Spinner";

const Login = ({ isLoginModalOpen, closeLoginModal, switchToRegister }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(false);

  if (!isLoginModalOpen) return null;

  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Clear out any previous errors

    const loginDetails = { email, password };
    setIsLoading(true);
    try {
      const response = await axios.post(
        `${apiBaseUrl}/customer/login`,
        loginDetails
      );
      const token = response.data.token;

      login(response.data, token);

      // Close the login modal after successful login
      closeLoginModal();

      // Redirect to the user profile page
      navigate(`/`);
    } catch (error) {
      // Handling specific error for email not verified
      if (
        error.response &&
        error.response.status === 401 &&
        error.response.data.message === "Email not verified"
      ) {
        setError(
          "Your email is not verified. Please check your email to verify your account."
        );
      } else {
        // Generic error handling
        setError(error.response?.data?.message || "Login failed");
      }

      console.log(error);
      // Optionally reset fields even if there's an error
      setEmail("");
      setPassword("");
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && email !== "" && password !== "") {
      handleSubmit(e);
    }
  };
  if (isLoading) {
    return <Spinner />;
  }
  return (
    <div className="absolute z-50 top-0 left-0 w-full flex bg-black bg-opacity-80 items-center justify-center h-screen">
      <form
        onSubmit={handleSubmit}
        className="relative w-full sm:w-2/3 lg:w-1/4 max-w-4xl border-slate-400 border-2 overflow-hidden bg-gradient-to-tr from-slate-900 to-slate-500 text-white rounded-md shadow-md p-8 m-4"
      >
        <button
          onClick={closeLoginModal}
          className="absolute top-4 right-4 text-xl text-white bg-transparent hover:bg-slate-600 rounded-full p-1"
        >
          &times;
        </button>
        <div className="flex justify-center">
          <img src={logo} alt="logo" className="block mb-2 h-20 px-3" />
        </div>
        <div className="flex justify-center">
          <h4 className="text-2xl mb-2">Login Form</h4>
        </div>
        <RowForm
          type="email"
          name="email"
          placeholder="Please enter your email address"
          value={email}
          onChange={handleEmailChange}
          onKeyDown={handleKeyDown}
        />
        <RowForm
          type="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={handlePasswordChange}
          onKeyDown={handleKeyDown}
        />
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
        <div className="text-center text-slate-200 mt-5">
          <p>
            Not a member?
            <button
              onClick={switchToRegister}
              className="ml-2 text-orange-300 bg-transparent"
            >
              Register Now!
            </button>
          </p>
          <Link to="/password-reset" className="text-orange-400 text-sm mt-2">
            Forgot Password?
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;

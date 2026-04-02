import React, { useState, useContext } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import RowForm from "../components/registration/RowForm";
import logo from "../assets/salogoshort.png";
import { AuthContext } from "../components/shared/auth-context";

const OnlineCourseInquire = () => {
  const authContext = useContext(AuthContext);
  const { isLoggedIn, user } = authContext;

  const location = useLocation();
  const productId = location.state?.productId;
  const [formData, setFormData] = useState({
    name: isLoggedIn ? `${user.firstName} ${user.lastName}` : "",
    email: isLoggedIn ? user.email : "",
    message: "",
    product: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const modifiedFormData = {
      ...formData,
      product: `${formData.product} On-Demand Course`,
    };
    try {
      // Call to backend API using Axios
      const response = await axios.post(
        `${apiBaseUrl}/forms/submitform`,
        modifiedFormData
      );
      // Handle response
      console.log("Email sent successfully: ", response.data);
      // Optionally reset form or give user feedback
      navigate(-1);
    } catch (error) {
      console.error("Error sending email: ", error.response || error);
      // Handle errors (e.g., show error message to the user)
    }
  };

  return (
    <div className="absolute z-50 top-0 left-0 w-full flex bg-black items-center justify-center h-screen">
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
          <h4 className="text-2xl ">Get Online Course Information</h4>
          <p className="text-md text-black font-bold mt-2 mb-2 bg-slate-200 p-2 rounded-md shadow-md">
            Our online course is currently unavailable, Kindly submit the below
            form and we will inform you when it's available along with a
            discount code for your patience.
          </p>
        </div>

        <div className="flex flex-col">
          <RowForm
            type="text"
            name="name"
            placeHolderText="Name"
            value={formData.name}
            onChange={handleChange}
          />
          <RowForm
            type="email"
            name="email"
            placeHolderText="Email"
            value={formData.email}
            onChange={handleChange}
          />
          <RowForm
            type="text"
            name="product"
            placeHolderText="Product"
            value={formData.product}
            onChange={handleChange}
          />
          <label htmlFor="" className="block text-sm mb-3 uppercase max-h-1.5">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Message"
            className="w-full py-1 px-2 mt-1 rounded-md bg-sky-100 border-2 border-sky-950 text-sky-950"
          />
        </div>
        {error && (
          <p className="text-orange-400 text-lg text-center italic">{error}</p>
        )}
        {/* <h2 className="mt-1 text-center">
          After updating your email, you will be logged out and required to
          validate your new email address.
        </h2> */}
        <button
          type="submit"
          className="mt-5 p-2 font-semibold bg-gradient-to-tr from-sky-700 to-sky-300 text-white rounded-md w-full"
        >
          Submit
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
export default OnlineCourseInquire;

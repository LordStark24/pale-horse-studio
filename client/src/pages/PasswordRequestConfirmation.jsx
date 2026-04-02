import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const PasswordRequestConfirmation = () => {
  return (
    <>
      <Navbar className={"bg-black"} />
      <div className="flex flex-col justify-center items-center text-center mt-20 h-[70vh]">
        <h2 className="text-2xl font-semibold mb-5">
          Password Reset Request Successful
        </h2>

        <p className="font-semibold">
          Please check your email for a Password Reset link.
        </p>

        <p className="mt-10">
          Note: The validation link will expire after 1 hour at which time you
          will need to contact support to resolve any access issues.
        </p>
        <div className="flex flex-col items-center justify-center mt-5">
          <p className="mt-5">For assistance: </p>
          <a
            href="mailto:inquire@starkagile.com"
            className="text-lg mt-5 px-2 font-semibold text-white bg-sky-800 rounded-md"
          >
            Email Support
          </a>
        </div>
      </div>
      <Footer className={"bg-black"} />
    </>
  );
};

export default PasswordRequestConfirmation;

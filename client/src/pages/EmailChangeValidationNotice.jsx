import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const EmailChangeValidationNotice = () => {
  return (
    <>
      <Navbar className={"bg-black"} />
      <div className="flex flex-col justify-center items-center text-center mt-20 h-[70vh]">
        <h2 className="text-2xl font-semibold mb-5">
          Your Email Has Been Successfully Updated!
        </h2>
        <p className="font-semibold mt-2">
          You will need to validate your email before you can login.
        </p>

        <p className="mt-2">
          Please check your email for the validation link. If you did not
          receive one and are unable to login, please email support
        </p>

        {/* <button className="mt-3 p-2 bg-gradient-to-tr from-sky-700 to-sky-300 text-white rounded-md">
          Validate Email
        </button> */}
        {/* <p className="mt-2">
          Didn't receive the email?{" "}
          <span className="">
            <Link to="#">Resend Email</Link>
          </span>
        </p> */}
        <p className="mt-10">
          Note: The validation link will expire after 3 hours at which time you
          will need to contact support to resolve access issues.
        </p>
        <a
          href="mailto:inquire@starkagile.com"
          className="text-lg mt-5 px-2 font-semibold text-white bg-sky-800 rounded-md"
        >
          Email Support
        </a>
      </div>
      <Footer className={"bg-black"} />
    </>
  );
};

export default EmailChangeValidationNotice;

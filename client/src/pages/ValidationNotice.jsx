import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ValidationNotice = () => {
  return (
    <>
      <Navbar className={"bg-black"} />
      <div className="flex flex-col justify-center items-center text-center mt-20 h-[70vh]">
        <h2 className="text-2xl font-semibold mb-5">
          Registration Successful!
        </h2>

        <p>
          Thank you for registering. Please check your email for a validation
          link.
        </p>
        <p className="font-semibold mt-2">
          You will need to validate your email before you can login.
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
        <p className="mt-2">
          For assistance,{" "}
          <a
            href="mailto:inquire@starkagile.com"
            className="text-lg mt-5 px-2 font-semibold text-white bg-sky-800 rounded-md"
          >
            Email Support
          </a>
          .
        </p>
      </div>
      <Footer className={"bg-black"} />
    </>
  );
};

export default ValidationNotice;

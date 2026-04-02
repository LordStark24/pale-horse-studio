import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../shared/auth-context";

const RedirectComponent = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const handleManualRedirect = () => {
    const targetPath = user && user.userId ? `/user/${user.userId}` : "/";
    navigate(targetPath);
    // Force a refresh after navigating
    window.location.reload();
  };

  return (
    <div className="flex flex-col px-10 justify-center items-center text-center h-screen">
      <h1 className="text-2xl font-semibold">Your Purchase Was Successful</h1>
      <h2 className="text-xl">Your receipt has been sent to you by email!</h2>
      <h2 className="text-xl mt-5">
        {user && user.userId
          ? "Click the button below to go to your profile."
          : "Please click the button to return to the main page."}
      </h2>
      <button
        onClick={handleManualRedirect}
        className="mt-5 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Go to Main Page
      </button>
    </div>
  );
};

export default RedirectComponent;

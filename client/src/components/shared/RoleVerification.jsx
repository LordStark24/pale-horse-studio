import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "./auth-context";

const RoleVerification = ({ allowedRoles, children }) => {
  const { user } = useContext(AuthContext); // Correctly accessing the context using useContext

  if (!user || !allowedRoles.includes(user.role)) {
    // If no user is logged in or the user's role is not allowed, redirect
    return <Navigate to="/" replace />;
  }

  return children;
};

export default RoleVerification;

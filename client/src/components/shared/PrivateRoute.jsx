import React, { useContext } from "react";
import { Navigate, useLocation, Outlet } from "react-router-dom";
import { AuthContext } from "../../components/shared/auth-context";

export const PrivateRoute = ({ children }) => {
  const { isLoggedIn } = useContext(AuthContext);

  if (!isLoggedIn) {
    // Redirect to home with login modal open
    return <Navigate to="/?login=true" replace />;
  }

  return children;
};

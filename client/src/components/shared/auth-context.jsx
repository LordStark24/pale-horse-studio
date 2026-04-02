import React, { createContext, useState, useEffect } from "react";

// Creating the context with default values
export const AuthContext = createContext({
  isLoggedIn: false,
  user: {
    customerId: "",
    firstName: "",
    lastName: "",
    email: "",
    image: "",
    role: "",
  },
  token: "",
  login: () => {},
  logout: () => {},
});

// Creating a provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUserData = localStorage.getItem("userData");
    return savedUserData ? JSON.parse(savedUserData) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [isLoggedIn, setIsLoggedIn] = useState(
    () => !!localStorage.getItem("token")
  );
  const INACTIVITY_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hrs

  const login = (userData, authToken) => {
    // Save user and token in localStorage
    localStorage.setItem("token", authToken);
    localStorage.setItem("userData", JSON.stringify(userData));

    // Update state
    setToken(authToken);
    setUser(userData);
    setIsLoggedIn(true);

    console.log("User logged in:", userData);
  };

  const logout = () => {
    // Remove user and token from localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("userData");

    // Reset state
    setToken(null);
    setUser(null);
    setIsLoggedIn(false);

    console.log("User logged out");
  };

  const decodeToken = (token) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (e) {
      console.error("Failed to decode JWT:", e);
      return null;
    }
  };

  useEffect(() => {
    const checkTokenExpiration = () => {
      if (token) {
        const decodedToken = decodeToken(token);
        const currentTime = Date.now() / 1000; // Current time in seconds
        if (decodedToken && decodedToken.exp < currentTime) {
          console.warn("Token expired, logging out");
          logout();
        }
      }
    };

    // Check token expiration immediately and on an interval
    checkTokenExpiration();
    const intervalId = setInterval(checkTokenExpiration, 60000);
    return () => clearInterval(intervalId);
  }, [token]);

  useEffect(() => {
    // Debugging to ensure `user` and `isLoggedIn` are set correctly
    console.log("Auth state on load:", { user, isLoggedIn, token });
  }, [user, isLoggedIn, token]);

  // Context provider value
  const contextValue = {
    user,
    token,
    isLoggedIn,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>
  );
};

// import React, { createContext, useState, useEffect } from "react";

// // Creating the context with default values
// export const AuthContext = createContext({
//   isLoggedIn: false, // boolean
//   user: {
//     customerId: "",
//     firstName: "",
//     lastName: "",
//     email: "",
//     image: "", // assuming you might have an image field
//     role: "",
//     // ... other user fields
//   },
//   token: "", // string
//   login: () => {},
//   logout: () => {},
// });

// // Creating a provider component
// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(() => {
//     const savedUserData = localStorage.getItem("userData");
//     return savedUserData ? JSON.parse(savedUserData) : null;
//   });
//   const [token, setToken] = useState(localStorage.getItem("token"));
//   const [isLoggedIn, setIsLoggedIn] = useState(!!token);
//   const INACTIVITY_TIMEOUT = 2 * 60 * 60 * 1000; // 2 hrs

//   const login = (userData, authToken) => {
//     localStorage.setItem("token", authToken);
//     localStorage.setItem("userData", JSON.stringify(userData));
//     setToken(authToken);
//     setIsLoggedIn(true);
//     setUser(userData);
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("userData");
//     setToken(null);
//     setIsLoggedIn(false);
//     setUser(null);
//   };

//   const decodeToken = (token) => {
//     try {
//       const base64Url = token.split(".")[1];
//       const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
//       const jsonPayload = decodeURIComponent(
//         atob(base64)
//           .split("")
//           .map(function (c) {
//             return "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2);
//           })
//           .join("")
//       );

//       return JSON.parse(jsonPayload);
//     } catch (e) {
//       console.error("Failed to decode JWT:", e);
//       return null;
//     }
//   };

//   useEffect(() => {
//     const checkTokenExpiration = () => {
//       if (token) {
//         const decodedToken = decodeToken(token);
//         const currentTime = Date.now() / 1000;
//         if (decodedToken && decodedToken.exp < currentTime) {
//           logout();
//         }
//       }
//     };

//     checkTokenExpiration();
//     const intervalId = setInterval(checkTokenExpiration, 60000);
//     return () => clearInterval(intervalId);
//   }, [token]);

//   // Context provider value
//   const contextValue = {
//     user,
//     token,
//     // Include any other context values or functions
//   };

//   return (
//     <AuthContext.Provider value={{ isLoggedIn, login, logout, user, token }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

import React, { createContext, useContext, useState } from "react";

const UserInfoContext = createContext();

export const UserInfoProvider = ({ children }) => {
  const [userData, setUserData] = useState(null); // Store user data

  const updateUser = (newUserData) => {
    setUserData(newUserData);
  };

  return (
    <UserInfoContext.Provider value={{ userData, updateUser }}>
      {children}
    </UserInfoContext.Provider>
  );
};

// Hook for easy access to context
export const useUserInfo = () => useContext(UserInfoContext);

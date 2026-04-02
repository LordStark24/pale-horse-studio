import React, { useState, useEffect } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { useUserInfo } from "./userInfoContext"; // Adjust the import path accordingly

const UserInfo = () => {
  const { userData, updateUser } = useUserInfo();
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ ...userData });

  useEffect(() => {
    setEditData({ ...userData });
  }, [userData]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const saveChanges = async () => {
    try {
      const response = await axios.put(
        `${apiBaseUrl}/admin/user/updateInfo`,
        editData
      );
      updateUser(response.data); // Update context with new user data
      setEditMode(false); // Exit edit mode
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  return (
    <div>
      {editMode ? (
        <>
          <input
            name="firstName"
            value={editData.firstName}
            onChange={handleInputChange}
          />
          <input
            name="lastName"
            value={editData.lastName}
            onChange={handleInputChange}
          />
          <input
            name="email"
            value={editData.email}
            onChange={handleInputChange}
            disabled
          />
          <input
            name="role"
            value={editData.role}
            onChange={handleInputChange}
            disabled
          />
          {/* Additional fields as necessary */}
          <button onClick={saveChanges}>Save</button>
        </>
      ) : (
        <>
          <p>
            {userData.firstName} {userData.lastName}
          </p>
          <p>{userData.email}</p>
          <p>{userData.role}</p>
          {/* Display other user info */}
          <button onClick={() => setEditMode(true)}>Edit</button>
        </>
      )}
    </div>
  );
};

export default UserInfo;

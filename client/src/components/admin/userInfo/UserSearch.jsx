import React, { useState } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { useUserInfo } from "./userInfoContext"; // Adjust the import path accordingly

const UserSearch = () => {
  const [searchParam, setSearchParam] = useState("");
  const { updateUser } = useUserInfo(); // Use the context to update user data globally

  const defaultUserData = {
    id: "",
    email: "",
    firstName: "",
    lastName: "",
    role: "",
    addresses: [
      {
        streetNum: "",
        streetName: "",
        apartmentNum: "",
        city: "",
        province: "",
        postalCode: "",
      },
    ],
    certifications: [
      {
        assessmentId: "",
        certName: "",
        score: "",
        dateOfAssessment: "",
        certNumber: "",
        attempts: "",
        passFail: "",
      },
    ],
    courses: [
      {
        name: "",
        enrollmentDate: "",
        dateCompleted: "",
        enrolled: false,
        progress: "",
      },
    ],
    // Add other related tables/fields here
  };

  const handleSearchChange = (e) => {
    setSearchParam(e.target.value);
  };

  const fetchUser = async () => {
    try {
      const response = await axios.get(
        `${apiBaseUrl}/admin/user/${searchParam}` // remove http://localhost:3000 for prod
      );
      // Adjust based on your server setup
      const fetchedData = response.data;

      // Merge fetched data with default structure
      const mergedData = {
        ...defaultUserData,
        ...fetchedData,
        addresses:
          fetchedData.addresses.length > 0
            ? fetchedData.addresses
            : defaultUserData.addresses,
        certifications:
          fetchedData.certifications.length > 0
            ? fetchedData.certifications
            : defaultUserData.certifications,
        courses:
          fetchedData.courses.length > 0
            ? fetchedData.courses
            : defaultUserData.courses,
      };

      updateUser(mergedData); // Use context method to update global user data
    } catch (error) {
      console.error("Error fetching user:", error);
      // Optionally, handle error by updating the context or displaying a message
    }
  };

  return (
    <div className="flex flex-row">
      <h2 className="text-md">Search for User:</h2>
      <input
        type="text"
        value={searchParam}
        onChange={handleSearchChange}
        placeholder="user ID or email"
        className="ml-2 px-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
      <button
        onClick={fetchUser}
        className="ml-2 bg-sky-800 rounded-md text-white px-2 hover:bg-sky-500 hover:text-black"
      >
        Search
      </button>
    </div>
  );
};

export default UserSearch;

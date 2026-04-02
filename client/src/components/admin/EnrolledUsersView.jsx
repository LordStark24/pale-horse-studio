import React, { useState } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const EnrolledUsersView = () => {
  const [classNumber, setClassNumber] = useState("");
  const [enrolledUsers, setEnrolledUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [classDetails, setClassDetails] = useState({ usersEnrolled: [] });

  const fetchEnrolledUsers = async () => {
    console.log("Class Number:", classNumber);
    setIsLoading(true);
    try {
      const response = await axios.get(
        `${apiBaseUrl}/admin/class/enrolled-users/${classNumber}`
      );
      setClassDetails(response.data); // Adjusted to set new state
      console.log("Response data:", response.data);
    } catch (error) {
      console.error("Error fetching enrolled users:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4 mt-40">
      <div className="mb-4">
        <label
          htmlFor="classNumber"
          className="block text-sm font-medium text-gray-700"
        >
          Class Number
        </label>
        <input
          type="text"
          id="classNumber"
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          value={classNumber}
          onChange={(e) => setClassNumber(e.target.value)}
        />
      </div>
      <button
        className="px-4 py-2 bg-blue-500 text-white rounded-md"
        onClick={fetchEnrolledUsers}
        disabled={isLoading}
      >
        {isLoading ? "Loading..." : "Fetch Enrolled Users"}
      </button>

      <div className="container mx-auto p-4 mt-5">
        {/* Input field and button remain the same */}

        <div className="">
          <h2 className="text-lg font-semibold">
            {classDetails.className} - {classDetails.classNumber}
          </h2>
          <ul>
            {classDetails.usersEnrolled.map((user, index) => (
              <li key={index} className="mb-2">
                {user.firstName} {user.lastName} - {user.email}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EnrolledUsersView;

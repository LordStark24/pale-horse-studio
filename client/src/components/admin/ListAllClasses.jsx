import React, { useState, useEffect } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const ListAllClasses = () => {
  const [trainingClasses, setTrainingClasses] = useState([]);
  const [showEnrolledUsers, setShowEnrolledUsers] = useState(null);
  const [enrolledUsers, setEnrolledUsers] = useState([]);

  useEffect(() => {
    const fetchTrainingClasses = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/admin/allClasses`);
        setTrainingClasses(response.data);
      } catch (error) {
        console.error("Error fetching classes:", error);
      }
    };

    fetchTrainingClasses();
  }, []);

  const fetchEnrolledUsers = async (classId) => {
    try {
      const response = await axios.get(
        `${apiBaseUrl}/admin/class/enrolled-users/${classId}`
      );
      setEnrolledUsers(response.data);
      setShowEnrolledUsers(classId);
    } catch (error) {
      console.error("Error fetching enrolled users:", error);
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 mt-40">List of Training Classes</h2>
      <table className="min-w-full leading-normal">
        <thead>
          <tr>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              ID
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Class Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              short Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Class Number
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Description
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Start Date
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              End Date
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Price
            </th>
            {/* Add more columns as needed */}
          </tr>
        </thead>
        <tbody>
          {trainingClasses.map((cls) => (
            <tr key={cls.id}>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.id}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.className}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.ShortName}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.ClassNumber}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.description}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.startDate}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.endDate}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.price}
              </td>
              {/* Add more user details as needed */}
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <button onClick={() => fetchEnrolledUsers(cls.id)}>
                  Show Enrolled Users
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {showEnrolledUsers && (
        <div className="enrolled-users-modal">
          <h3>Enrolled Users</h3>
          <ul>
            {enrolledUsers.map((user) => (
              <li key={user.id}>
                {user.firstName} {user.lastName}
              </li>
            ))}
          </ul>
          <button onClick={() => setShowEnrolledUsers(null)}>Close</button>
        </div>
      )}
      {trainingClasses.length === 0 && <div>No training classes found</div>}
    </div>
  );
};

export default ListAllClasses;

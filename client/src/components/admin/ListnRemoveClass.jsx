import React, { useState, useEffect } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const ListnRemoveClass = () => {
  const [trainingClasses, setTrainingClasses] = useState([]);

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

  const deleteClass = async (classId) => {
    try {
      await axios.delete(`${apiBaseUrl}/admin/class/${classId}`);
      const updatedClasses = trainingClasses.filter(
        (cls) => cls.id !== classId
      );
      setTrainingClasses(updatedClasses);
      alert("Class deleted successfully.");
    } catch (error) {
      console.error("Error deleting class:", error);
      alert("Failed to delete class.");
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 mt-40">List of Training Classes</h2>
      <table className="min-w-full leading-normal">
        <thead>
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
            Start Date
          </th>
          <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            End Date
          </th>
          <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Price
          </th>
          <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
            Enrolled
          </th>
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
                {cls.shortName}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.classNumber}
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
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {cls.enrolledUsers}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <button
                  onClick={() => deleteClass(cls.id)}
                  className="bg-red-700 rounded-md px-2 text-white font-semibold hover:bg-red-500 hover:text-black"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {trainingClasses.length === 0 && <div>No training classes found</div>}
    </div>
  );
};

export default ListnRemoveClass;

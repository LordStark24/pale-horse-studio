import React, { useState } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const UpdateTraining = () => {
  const [formData, setFormData] = useState({
    className: "",
    shortName: "",
    classNumber: "",
    description: "",
    type: "",
    startDate: "",
    endDate: "",
    startTime: "",
    endTime: "",
    price: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        `${apiBaseUrl}/admin/addClass`,
        formData
      );
      console.log(response.data);
      alert("Training class added successfully");
      setFormData({
        className: "",
        shortName: "",
        classNumber: "",
        description: "",
        type: "",
        startDate: "",
        endDate: "",
        startTime: "",
        endTime: "",
        price: "",
      });
    } catch (error) {
      console.error("Failed to add training class:", error);
      alert("Failed to add training class");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-40">
      <table className="min-w-full leading-normal">
        <thead>
          <tr>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Field
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Value
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Dynamically generate input rows */}
          {Object.keys(formData).map((key) => (
            <tr key={key}>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {key.charAt(0).toUpperCase() +
                  key.slice(1).replace(/([A-Z])/g, " $1")}
                :
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <input
                  type={
                    key.includes("Date")
                      ? "date"
                      : key === "price"
                      ? "number"
                      : "text"
                  }
                  name={key}
                  value={formData[key]}
                  onChange={handleChange}
                  placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                  className="ml-10"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="submit"
        className="mt-10 bg-sky-900 rounded-md text-white px-2 py-1"
      >
        Add Training Class
      </button>
    </form>
  );
};

export default UpdateTraining;

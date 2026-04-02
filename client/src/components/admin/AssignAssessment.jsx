import React, { useState } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const AssignAssessment = () => {
  const [userId, setUserId] = useState("");
  const [assessmentId, setAssessmentId] = useState("");
  const [certName, setCertName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = `${apiBaseUrl}/admin/user/assignAssessment`;
      const data = { userId, assessmentId, certName };
      const response = await axios.post(url, data, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.status === 200) {
        console.log("Assessment assigned successfully");
        alert("Assessment assigned successfully!");
        setUserId("");
        setAssessmentId("");
        setCertName("");
      } else {
        console.error("Failed to assign assessment");
        alert("Failed to assign assessment. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("An error occurred. Please try again.");
    }
  };

  return (
    <div className="flex flex-col flex-wrap justify-between p-4 mt-20">
      <h1 className="flex items-center text-center justify-center text-xl font-bold mb-5">
        Assign Assessments to User
      </h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-row">
          <h2 className="text-md">For User Id:</h2>
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="User ID"
            className="input input-bordered w-full max-w-xs ml-2"
          />
        </div>
        <div className="flex flex-row">
          <h2 className="text-md">Assessment Id:</h2>
          <select
            value={assessmentId}
            onChange={(e) => setAssessmentId(e.target.value)}
            className="select select-bordered w-full max-w-xs ml-2"
          >
            <option value="">Select Assessment</option>
            <option value="sapm">sapm</option>
            <option value="sasc">sasc</option>
            <option value="saam">saam</option>
            <option value="saap">saap</option>
          </select>
        </div>
        <div className="flex flex-row">
          <h2 className="text-md">Enter Cert. Name:</h2>
          <select
            value={certName}
            onChange={(e) => setCertName(e.target.value)}
            className="select select-bordered w-full max-w-xs ml-2"
          >
            <option value="">Select Certification</option>
            <option value="Project Management">Project Management</option>
            <option value="Scrum Coach">Scrum Coach</option>
            <option value="Agile Mentor">Agile Mentor</option>
            <option value="Agile Practices">Agile Practices</option>
          </select>
        </div>
        <div className="flex flex-row">
          <button
            type="submit"
            className="btn btn-primary mt-2 px-2 bg-green-500 text-black rounded-md hover:bg-green-900 hover:text-white"
          >
            Assign Assessment
          </button>
        </div>
      </form>
    </div>
  );
};

export default AssignAssessment;

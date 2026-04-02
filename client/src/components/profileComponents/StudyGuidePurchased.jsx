import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../../components/shared/auth-context";

import studyGuide1 from "../../assets/StarkAgile.png";
import studyGuide2 from "../../assets/StarkAgile.png";
import defaultImage from "../../assets/StarkAgile.png";
// Import other Study Guide images as needed

const StudyGuidesPurchased = () => {
  const [studyGuides, setStudyGuides] = useState([]);
  const { user, token } = useContext(AuthContext);
  const navigate = useNavigate();

  // Mapping from Study Guide names to their assessment IDs
  const studyGuideIdMapping = {
    "Scrum Master+ Certification Study Guide": "sasc",
    "Agile Mentor Certification Study Guide": "saam",
    "Agile Practices Certification Study Guide": "saap",
    "Project Management Certification Study Guide": "sapm",
  };

  // Image to guide mapping
  const studyGuideImages = {
    "Scrum Master+ Certification Study Guide": studyGuide1,
    "Agile Mentor Certification Study Guide": studyGuide1,
    "Agile Practices Certification Study Guide": studyGuide1,
    "Project Management Certification Study Guide": studyGuide1,
  };

  useEffect(() => {
    const fetchStudyGuides = async () => {
      try {
        const userId = user ? user.userId : null;

        if (userId && token) {
          const response = await axios.get(
            `${apiBaseUrl}/users/studyGuides/${userId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setStudyGuides(response.data);
        }
      } catch (error) {
        console.error("Error fetching study guides:", error);
      }
    };

    fetchStudyGuides();
  }, [user, token]);

  //File download logic to obtain cert package
  const handleDownloadClick = async (assessmentId) => {
    try {
      const userId = user ? user.userId : null;

      if (userId && token) {
        const response = await axios.get(
          `${apiBaseUrl}/users/pdfDownload/${assessmentId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            responseType: "blob",
          }
        );

        // Create a blob URL for the badge data
        const badgeBlob = new Blob([response.data], {
          type: "application/zip",
        });
        const badgeUrl = URL.createObjectURL(badgeBlob);

        // Create an anchor element to trigger the download
        const downloadLink = document.createElement("a");
        downloadLink.href = badgeUrl;
        downloadLink.download = `${assessmentId}_Study_Guide.pdf`;
        downloadLink.click();
      }
      // Clean up by revoking the blob URL
      URL.revokeObjectURL(badgeUrl);
    } catch (error) {
      console.error("Error downloading badge:", error);
    }
  };

  // Function to render each purchased Study Guide as a card
  const renderStudyGuideCard = (studyGuide, index) => {
    // Determine the image source based on the purchased item's name
    const imageSrc = studyGuideImages[studyGuide.itemName] || defaultImage;

    // Retrieve the assessment ID using the study guide name
    const assessmentId = studyGuideIdMapping[studyGuide.itemName];

    return (
      <div
        key={index}
        className="card flex flex-col w-64 items-center bg-white shadow-md rounded-lg p-4 m-5"
      >
        <img
          src={imageSrc}
          alt={`${studyGuide.itemName} Study Guide`}
          className="h-40"
        />
        <div className="mt-2 text-center flex flex-col items-center justify-center">
          <p className="text-lg text-sky-900 font-semibold">
            {studyGuide.itemName}
          </p>
          <div className="flex flex-col">
            <button
              className="bg-sky-900 hover:bg-sky-600 text-white py-1 px-4 rounded-md shadow-xl m-2"
              onClick={() => handleDownloadClick(assessmentId)}
            >
              Get Study Guide
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
      <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
        <div className="bg-white rounded-md px-2 sm:w-[40rem] text-center shadow-md">
          <h1 className="text-3xl font-semibold text-center">
            Your Study Guides
          </h1>
        </div>
        <div className="flex flex-wrap justify-center mt-5 scale-110 ">
          {studyGuides.length > 0 ? (
            studyGuides.map((studyGuide, index) =>
              renderStudyGuideCard(studyGuide, index)
            )
          ) : (
            <div className="bg-white  py-4 px-20 mt-20 rounded-lg">
              <h1 className="text-lg font-semibold text-center">
                You don't have any Study Guides yet.
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StudyGuidesPurchased;

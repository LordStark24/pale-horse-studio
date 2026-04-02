import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../../components/shared/auth-context";

// Importing the certification images
import saam from "../../assets/hex/SAAM2.png";
import sasc from "../../assets/hex/SASC2.png";
import saap from "../../assets/hex/SAAP2.png";
import sapm from "../../assets/hex/SAPM2.png";
import defaultImage from "../../assets/hex/SAPM2.png";

const CertsAchieved = () => {
  // Updated state to hold an array of certifications
  const [certifications, setCertifications] = useState([]);
  const { user, token } = useContext(AuthContext);

  const navigate = useNavigate();

  // Mapping of assessmentIDs to certification names
  const courseNameMapping = {
    sasc: "Scrum Master+",
    saam: "Agile Mentor",
    saap: "Agile Practices",
    sapm: "Project Management",
  };

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        if (user && token) {
          const response = await axios.get(
            `${apiBaseUrl}/users/certifications/${user.userId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          // Set the certifications data received from the API
          setCertifications(response.data);
          console.log("Response Data:", response.data);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [user, token]);

  // Function to handle click event on certification image to get Certificate
  const handleCertClick = (cert) => {
    console.log("Clicked certName:", cert.certName);
    const certData = cert;

    if (certData) {
      const firstName = user.firstName;
      const lastName = user.lastName;
      const date = cert.dateOfAssessment;
      const courseName = cert.certName;
      const certNum = cert.certNumber;

      navigate("/viewCert", {
        state: {
          ...certData,
          firstName,
          lastName,
          date,
          courseName,
          certNum,
        },
      });
    } else {
      console.error("Certification data not found");
    }
  };

  // Function to map assessment IDs to images
  const getCertImages = (assessmentId) => {
    const certImages = {
      saam,
      sasc,
      saap,
      sapm,
      default: defaultImage,
    };

    return certImages[assessmentId] || defaultImage;
  };

  // Function to render certification cards
  const renderCertCards = () => {
    return certifications.map((cert) => {
      const certKey = `${cert.certName}-${cert.certNumber}`;
      const imageSrc = getCertImages(cert.assessmentId);
      return renderCertCard(cert, imageSrc, certKey);
    });
  };

  //File download logic to obtain cert package
  const handleDownloadClick = async (assessmentId) => {
    try {
      if (user && token) {
        const response = await axios.get(
          `${apiBaseUrl}/users/download/${assessmentId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            responseType: "blob", // Specify responseType as 'blob' to handle binary data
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
        downloadLink.download = `${assessmentId}-badge.zip`;
        downloadLink.click();

        // Clean up by revoking the blob URL
        URL.revokeObjectURL(badgeUrl);
      }
    } catch (error) {
      console.error("Error downloading badge:", error);
    }
  };

  // Function to render each certification as a card
  const renderCertCard = (cert, imageSrc, key) => {
    return (
      <div
        key={key}
        className="card flex flex-col items-center bg-white shadow-md rounded-lg p-4 m-5 "
      >
        <img
          src={imageSrc}
          alt={`${cert.certName} Certification`}
          className="h-40"
        />
        <div className="mt-2 text-center">
          <p className="text-lg text-sky-900 font-semibold">
            {cert.certName} {/* Directly using certName from data */}
          </p>
          {/* Add additional details as needed */}
          <div className="flex flex-col">
            <button
              className="bg-sky-900 hover:bg-sky-600 text-white py-1 px-4 rounded-md shadow-xl m-2"
              onClick={() => handleCertClick(cert)}
            >
              View Certificate
            </button>
            <button
              className=" bg-sky-600 hover:bg-sky-900 text-white py-1 px-4 rounded mx-2 mt-2 mb-5"
              onClick={() => handleDownloadClick(cert.assessmentId)}
            >
              Download Badge
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
      <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 pb-20 sm:pb-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
        <div className="bg-white rounded-md sm:w-[40rem] px-2 text-center shadow-md">
          <h1 className="text-3xl font-semibold text-center">
            Your Certifications
          </h1>
        </div>
        <div className="flex flex-wrap justify-center mt-20 sm:mt-5 scale-110 ">
          {certifications.length > 0 ? (
            renderCertCards()
          ) : (
            <div className="bg-white  py-4 px-20 mt-20 rounded-lg">
              <h1 className="text-lg font-semibold text-center">
                You don't have any certifications yet.
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CertsAchieved;

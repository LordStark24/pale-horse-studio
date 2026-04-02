import React, { useState, useEffect } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// Importing the certification images
import saam from "../../assets/hex/SAAM2.png";
import sasc from "../../assets/hex/SASC2.png";
import saap from "../../assets/hex/SAAP2.png";
import sapm from "../../assets/hex/SAPM2.png";

const CertsAttempted = () => {
  const [userData, setUserData] = useState({
    certAttempted: [],
    // Add any other user fields you need
  });

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const token = localStorage.getItem("token"); // Retrieve the stored JWT token
        const userId = localStorage.getItem("userId"); // Retrieve the stored user ID

        const response = await axios.get(`${apiBaseUrl}/user/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`, // Include the token in the request header
          },
        });
        setUserData(response.data.user); // Set user data from response
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, []);

  // Function to determine the image URLs based on the certPassed values
  const getCertImages = (certNames) => {
    const certImages = {
      sapm: sapm,
      sasc: sasc,
      saap: saap,
      saam: saam,
      // Add more mappings as needed
    };

    return certNames.map(
      (certName) => certImages[certName] || "/path/to/default.jpg"
    );
  };

  return (
    <div className="flex flex-col h-[25vh] mt-5">
      <h1 className="text-2xl font-semibold">Certification Attempted</h1>
      <div className="flex flex-row mt-5">
        {userData.certAttempted.length === 0 ? (
          getCertImages(userData.certAttempted).map((imageSrc, index) => (
            <img
              key={index}
              src={imageSrc}
              alt="Certification"
              className="h-40"
            />
          ))
        ) : (
          <h1 className="text-xl mt-5 ml-5 ">No pending certifications.</h1>
        )}
      </div>
    </div>
  );
};

export default CertsAttempted;

import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../../components/shared/auth-context";

// Import images
import saam from "../../assets/hex/saam_grey.png";
import sasc from "../../assets/hex/sasc_grey.png";
import saap from "../../assets/hex/saap_grey.png";
import sapm from "../../assets/hex/sapm_grey.png";
import defaultImage from "../../assets/hex/Default.png";

const AssessmentsPurchased = () => {
  const [certsAttemptedData, setCertsAttemptedData] = useState([]);
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const userId = user ? user.userId : null;

        if (userId && token) {
          const response = await axios.get(
            `${apiBaseUrl}/users/assessments/${userId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setCertsAttemptedData(response.data);
        }
      } catch (error) {
        console.log("Error fetching user data:", error);
      }
    };

    fetchUserData();
  }, [user, token]);

  const handleCertClick = (assessmentId) => {
    navigate(`/assessment/${assessmentId}`);
  };

  const getCertImage = (assessmentId) => {
    switch (assessmentId) {
      case "sasc":
        return sasc;
      case "saam":
        return saam;
      case "saap":
        return saap;
      case "sapm":
        return sapm;
      default:
        return defaultImage;
    }
  };

  return (
    <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
      <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
        <div className="bg-white rounded-md px-2 sm:w-[40rem] text-center shadow-md">
          <h1 className="text-3xl font-semibold text-center">
            Your Assessments
          </h1>
        </div>
        <div className="flex flex-wrap justify-center mt-5">
          {certsAttemptedData.length > 0 ? (
            certsAttemptedData.map((certAttempt, index) => (
              <div
                key={index}
                className="bg-white w-[250px] h-[350px] m-4 rounded-lg cursor-pointer"
              >
                <img
                  src={getCertImage(certAttempt.assessmentId)}
                  alt={certAttempt.assessmentId}
                  className="w-full h-[200px] object-cover mt-5"
                />
                <div className="flex flex-col items-center justify-center p-4">
                  <button
                    onClick={() => handleCertClick(certAttempt.assessmentId)}
                    className="mt-2 bg-sky-900 text-white px-4 py-2 rounded-md hover:bg-sky-600"
                  >
                    Take Assessment
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white sm:w-[40rem] py-5 px-2 mt-20 rounded-lg">
              <h1 className="text-xl font-semibold text-center">
                You don't have any assessments yet.
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentsPurchased;

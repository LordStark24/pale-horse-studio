import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
// import Confetti from "react-confetti";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
import { AuthContext } from "../../components/shared/auth-context";

const QuizResults = ({ score, questionCount, resetQuiz, assessmentId }) => {
  const { user, token } = useContext(AuthContext);
  const percentage = Math.round((score / questionCount) * 100);
  const navigate = useNavigate();
  const [certNum, setCertNum] = useState("");

  const generateCertificateNumber = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    return `${year}${month}${day}-${hours}${minutes}${seconds}`;
  };

  useEffect(() => {
    const updateUserResults = async () => {
      if (!user || !token) return; // Check if user and token are available

      const userId = user.userId; // Using userId from AuthContext
      const date = new Date().toLocaleDateString();
      const finalScore = percentage;
      const passFail = percentage >= 80 ? "pass" : "fail";
      const generatedCertNum =
        passFail === "pass" ? generateCertificateNumber() : null;

      try {
        await axios.post(
          `${apiBaseUrl}/users/results`, // remove http://localhost:3000 for prod
          {
            userId,
            assessmentId,
            score: finalScore,
            dateOfAssessment: date,
            certNumber: generatedCertNum,
            attempts: 1,
            passFail,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`, // Using token from AuthContext
            },
          }
        );
      } catch (error) {
        console.error("Error updating user results:", error);
      }
    };

    updateUserResults();
  }, [percentage, assessmentId, score, questionCount, user, token]);

  const handleProfileRedirect = () => {
    navigate("/user/profile");
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="flex flex-col justify-center items-center sm:w-2/5 h-96 bg-white shadow-xl">
        <h1 className="text-5xl font-bold mb-4">
          {percentage >= 80 ? "PASS" : "FAIL"}
        </h1>
        <h2 className="text-5xl font-bold text-center mt-2 mb-5">
          {percentage}%
        </h2>
        {percentage >= 80 && (
          <>
            {/* <Confetti numberOfPieces={100} wind={0.05} gravity={0.1} /> */}
            <p className="flex flex-wrap text-sm px-5">
              You can access your certificate and badge from your profile!
            </p>
          </>
        )}
        <p className="text-lg mt-5 px-10">
          You scored {score} out of {questionCount} correctly.
        </p>
        <button
          className="bg-[#13517D] text-white font-bold py-2 px-4 rounded mt-4"
          onClick={handleProfileRedirect}
        >
          Return to Profile
        </button>
      </div>
    </div>
  );
};

export default QuizResults;

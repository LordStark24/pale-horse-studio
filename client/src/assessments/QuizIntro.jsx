import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import assessmentIntros from "./assessmentIntros.json";

const QuizIntro = () => {
  const { assessmentId } = useParams();
  const [introData, setIntroData] = useState(null);

  useEffect(() => {
    if (assessmentId && assessmentIntros[assessmentId]) {
      setIntroData(assessmentIntros[assessmentId]);
    }
  }, [assessmentId]);

  if (!introData) {
    console.error(`No intro data found for assessmentId: ${assessmentId}`);
    return (
      <div className="flex flex-col text-center mt-20 h-[45vh] justify-center items-center">
        <h2 className="text-2xl font-bold mb-4">Quiz Introduction Not Found</h2>
        <p>Sorry, we couldn't load the introduction for this Assessment.</p>
        <p>
          It's possible the quiz ID is incorrect or the quiz introduction does
          not exist.
        </p>
        <Link
          to="/"
          className="mt-5 bg-blue-500 text-white font-bold rounded-lg py-2 px-5 shadow-md"
        >
          Go to Home
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="h-screen m-20">
        <div className="flex flex-col sm:mt-[250px] text-center w-full">
          <h1 className="text-3xl mt-5 ">{introData.title}</h1>
          <p className="text-lg my-5 sm:mx-24 sm:px-24 text-center">
            {introData.description}
          </p>
          <p className="text-lg sm:mx-24 sm:px-24 text-center">
            {introData.details}
          </p>
          <p className="text-lg sm:mx-24 sm:px-24 mt-10 text-center">
            When you are ready to begin, press:
          </p>
          <Link
            to={`/assessment/${assessmentId}/assessment`}
            state={{ assessmentId }}
            className="flex justify-center"
          >
            <button className=" mt-5 bg-[#13517D] text-white font-bold rounded-lg py-2 px-5 shadow-md ">
              Start Quiz
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default QuizIntro;

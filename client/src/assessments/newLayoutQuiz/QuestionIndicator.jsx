import React from "react";

const QuestionIndicator = ({ totalQuestions, currentQuestion }) => {
  return (
    <div className="flex justify-center w-full h-fit mt-5 sm:mt-0 sm:pb-40 ">
      {Array.from({ length: totalQuestions }, (_, index) => (
        <div
          key={index}
          className={`w-2 h-2 rounded-full mx-1 ${
            index === currentQuestion ? "bg-[#13517D]" : "bg-gray-100"
          }`}
        ></div>
      ))}
    </div>
  );
};

export default QuestionIndicator;

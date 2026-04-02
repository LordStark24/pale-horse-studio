import React from "react";

const QuizQuestion = ({ questionData, handleAnswerClick }) => {
  return (
    <div className="flex flex-row justify-center items-center pt-20 sm:h-[75vh]">
      <div className="flex flex-col items-center justify-center sm:w-3/5 sm:h-[35rem] bg-white shadow-xl">
        <h1 className="text-2xl text-center font-bold items-center my-10 mx-5 sm:mb-10 sm:mx-20 sm:px-10 sm:h-10">
          {questionData.question}
        </h1>
        <div className="sm:grid sm:grid-cols-2 sm:gap-4 flex flex-wrap justify-center items-center mb-10 sm:mb-0">
          {questionData.options.map((option, index) => (
            <button
              key={index}
              className={`bg-[#13517D] w-[400px] text-white my-2 sm:my-0 font-bold py-2 px-4 h-32 text-xl rounded`}
              onClick={() => handleAnswerClick(questionData.answer === option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuizQuestion;

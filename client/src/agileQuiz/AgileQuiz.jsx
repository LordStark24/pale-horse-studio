import { useState } from "react";
import Confetti from "react-confetti";
import quizData from "./SMInterviewQuestions.json";
import { Link } from "react-router-dom";

function AgileQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswerOptionClick = (isCorrect) => {
    if (isCorrect) {
      setScore(score + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizData.questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  // const purpleColors = ["#7B2CBF", "#A23DBF", "#B752D1", "#C16FD1", "#CE8BE4"];

  const renderResult = () => {
    const percentage = Math.round((score / quizData.questions.length) * 100);
    return (
      <div className="flex">
        <div className="flex flex-col items-center mt-40 h-screen w-full">
          <h1 className="text-5xl font-bold mb-4">
            {percentage >= 80 ? "PASS" : "FAIL"}
          </h1>
          <h2 className="text-5xl font-bold text-center mt-2 mb-5">
            {percentage}%
          </h2>
          {percentage >= 80 ? (
            <Confetti
              numberOfPieces={100}
              wind={0.05}
              gravity={0.1}
              // colors={purpleColors}
            />
          ) : null}
          <p className="text-lg">
            You scored {score} out of {quizData.questions.length} correctly.
          </p>
          <Link to="/quizpage">
            <button
              className="bg-[#13517D] text-white font-bold py-2 px-4 rounded mt-4"
              onClick={resetQuiz}
            >
              Retry
            </button>
          </Link>
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    const currentQuestionData = quizData.questions[currentQuestion];
    return (
      <div className="flex flex-row justify-center my-40">
        <div className="flex flex-col items-center justify-center h-full">
          <h1 className="text-3xl font-bold mb-10 mx-40 px-20">
            {currentQuestionData.question}
          </h1>
          <div className="grid grid-cols-2 gap-4">
            {currentQuestionData.options.map((option, index) => (
              <button
                key={index}
                className={`bg-[#13517D] w-[300px] text-white font-bold py-2 px-4 text-xl rounded ${
                  showResult && currentQuestionData.answer === option
                    ? "bg-green-500 text-white"
                    : ""
                } ${
                  showResult && currentQuestionData.answer !== option
                    ? "bg-red-500 text-white"
                    : ""
                }`}
                onClick={() =>
                  handleAnswerOptionClick(currentQuestionData.answer === option)
                }
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex justify-center w-full mt-10">
            {quizData.questions.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${
                  index === currentQuestion ? "bg-[#13517D]" : "bg-gray-300"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-screen justify-center">
      {showResult ? renderResult() : renderQuiz()}
    </div>
  );
}

export default AgileQuiz;

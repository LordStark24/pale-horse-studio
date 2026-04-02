import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import QuizQuestion from "./QuizQuestion";
import QuizResults from "./QuizResults";
import QuestionIndicator from "./QuestionIndicator";

const QuizContainer = () => {
  const { assessmentId } = useParams();
  const [quizData, setQuizData] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Function to toggle full screen mode
  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((err) => {
        console.error(
          `Error attempting to enable full-screen mode: ${err.message} (${err.name})`
        );
      });
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };

  // Load quiz data
  useEffect(() => {
    async function loadQuizData() {
      try {
        const data = await import(`../quizData/${assessmentId}.json`);
        setQuizData(data.default);
      } catch (error) {
        console.error(
          "Error loading quiz data for assessmentId:",
          assessmentId,
          error
        );
      }
    }

    if (assessmentId) {
      loadQuizData();
    }

    // Enter full screen when the quiz starts
    toggleFullScreen();

    // Exit full screen and cleanup when the component unmounts
    return () => {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    };
  }, [assessmentId]);

  // Warn before leaving the page
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (!showResult) {
        e.preventDefault();
        e.returnValue = "";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [showResult]);

  // Disable right-click
  useEffect(() => {
    const handleRightClick = (e) => e.preventDefault();
    document.addEventListener("contextmenu", handleRightClick);

    return () => {
      document.removeEventListener("contextmenu", handleRightClick);
    };
  }, []);

  const handleAnswerOptionClick = (isCorrect) => {
    if (isCorrect) {
      setScore((prevScore) => prevScore + 1);
    }

    const nextQuestion = currentQuestion + 1;
    if (quizData && nextQuestion < quizData.questions.length) {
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

  if (!quizData) {
    return <div>Loading quiz...</div>;
  }

  return (
    <div className="w-screen h-screen justify-center bg-slate-400">
      {showResult ? (
        <QuizResults
          score={score}
          questionCount={quizData.questions.length}
          resetQuiz={resetQuiz}
          assessmentId={assessmentId}
        />
      ) : (
        <>
          <QuizQuestion
            questionData={quizData.questions[currentQuestion]}
            handleAnswerClick={handleAnswerOptionClick}
          />
          <QuestionIndicator
            totalQuestions={quizData.questions.length}
            currentQuestion={currentQuestion}
          />
        </>
      )}
    </div>
  );
};

export default QuizContainer;

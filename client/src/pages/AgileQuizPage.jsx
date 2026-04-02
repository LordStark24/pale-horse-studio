import { Link } from "react-router-dom";
// import QuizSidebar from "../agileQuiz/QuizSidebar";

const AgileQuizPage = () => {
  return (
    <>
      <div className=" h-screen m-20">
        <div className="flex flex-col mt-[250px] text-center w-full">
          <h1 className="text-3xl mt-5 ">
            Welcome to the Scrum Master Interview Preparation Quiz
          </h1>
          <p className="text-lg my-5 mx-24 px-24 text-center">
            This quiz is designed to help you prepare for an interview for a
            Scrum Master position by assessing your knowledge of Scrum and how
            you would manage certain situations.
          </p>
          <p className="text-lg mx-24 px-24 text-center">
            There are 20 questions on Scrum and 10 situational questions. Choose
            the best answer out of 4 options provided for each questions. At the
            end of the quiz you will be presented with your result.{" "}
          </p>
          <p className="text-lg mx-24 px-24 mt-10 text-center">
            When you are ready to start, press:
          </p>
          <Link to="/quizpage/smquiz" className="flex justify-center">
            <button className=" mt-5 bg-[#13517D] text-white font-bold rounded-lg py-2 px-5 shadow-md ">
              Start Quiz
            </button>
          </Link>
        </div>
      </div>
    </>
  );
};

export default AgileQuizPage;

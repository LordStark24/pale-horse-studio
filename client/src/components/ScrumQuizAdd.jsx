import { Link } from "react-router-dom";
import ChatPic from "../assets/SMQuiz.jpg";

const ScrumQuizAdd = () => {
  return (
    <div className="flex w-full h-full p-2 md:h-[50vh] md:p-10 overflow-hidden">
      <div className="grid grid-cols-1 mt-10 md:flex md:flex-row ">
        <div className="flex w-50 justify-center items-center -rotate-12 ">
          <Link to="/quizpage">
            <img className="w-full shadow-lg rounded-lg" src={ChatPic} alt="" />
          </Link>
        </div>
        <div className="flex flex-col justify-center text-center items-center md:items-start md:text-left p-10 md:p-14 lg:p-20 xl:p-28  ">
          <h1 className="font-semibold text-2xl mt-5 md:text-3xl text-[#13517D] pb-5 ">
            Are you ready for your Scrum Master Interview?
          </h1>
          <p className="flex flex-wrap text-2xl md:text-xl text-[#13517D]">
            This quiz contains 20 Scrum Knowledge questions and 10 situational
            questions to help prepare you for your interview.
          </p>

          <p className="flex flex-wrap text-2xl mt-5 md:text-xl  text-[#13517D]">
            {" "}
            You only need 80% to pass, but one wrong question could mean you are
            not getting that job...
          </p>

          <Link
            to="/quizpage"
            className="mt-5 justify-center items-center text-center text-white bg-[#13517D] border-black border-2 w-fit py-2 px-8 rounded-3xl text-lg drop-shadow-md hover:bg-[#59a5ec] hover:text-white active:bg-[#0F3F61] "
          >
            Go to Quiz
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ScrumQuizAdd;

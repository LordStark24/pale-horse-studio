import { Link } from "react-router-dom";

const LeftSection = ({ image, titleText, infoText, link, className }) => {
  return (
    <div
      className={`flex w-full min-h-[400px] p-10 lg:p-10 overflow-hidden ${className}`}
    >
      <div className="grid grid-cols-1 mt-10 md:flex md:flex-col md:ml-10 ">
        <div className="flex justify-center items-center ">
          <img className="w-full md:w-[75%] h-auto p-5" src={image} alt="" />
        </div>
        <div className="flex flex-col justify-center text-center items-center md:items-start md:text-left  md:p-10 lg:p-10 ">
          <h1 className="font-semibold text-4xl mt-5 md:text-3xl text-white pb-5 ">
            {titleText}
          </h1>
          <p className="flex flex-wrap min-h-[150px] text-xl md:text-xl text-white">
            {infoText}
          </p>

          <div className="flex flex-row w-full justify-center md:mb-10 md:pb-5 md:justify-start">
            <Link
              to={link}
              className="mt-5 justify-center items-center text-center text-white border-white border-2 shadow-xl hover:shadow-none w-fit py-2 px-8 rounded-3xl text-lg drop-shadow-md hover:bg-sky-950 hover:text-white hover:border-transparent "
            >
              I want this Certification
            </Link>
            {/* <Link
              to={link}
              className="mt-5 justify-center items-center text-center text-green-950  bg-green-500 border-green-950 border-2 w-fit py-2 px-8 rounded-3xl text-lg drop-shadow-md hover:bg-green-200 hover:text-black active:bg-[#0F3F61] active:text-white "
            >
              Write Assessment
            </Link> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSection;

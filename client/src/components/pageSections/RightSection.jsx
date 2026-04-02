import { Link } from "react-router-dom";

const RightSection = ({ image, titleText, infoText, link, className }) => {
  return (
    <div
      className={`flex w-full min-h-[400px] p-10 lg:p-10 overflow-hidden ${className}`}
    >
      <div className="grid grid-cols-1 mt-10 md:flex md:flex-col md:ml-10  ">
        <div className="flex justify-center items-center ">
          <img className="w-full md:w-[75%] h-auto p-5" src={image} alt="" />
        </div>
        <div className="flex flex-col justify-center text-center items-center md:items-start md:text-left md:p-10 lg:p-10  ">
          <h1 className="font-semibold text-4xl text-white mt-5 md:text-3xl pb-5 ">
            {titleText}
          </h1>
          <p className="flex flex-wrap text-xl min-h-[150px] text-white md:text-xl  ">
            {infoText}
          </p>
          <div className="flex flex-row w-full justify-center md:mb-10 md:pb-5  md:justify-start z-10">
            <Link
              to={link}
              className="mt-5 justify-center items-center text-center text-white border-white border-2 shadow-xl hover:shadow-none w-fit py-2 px-8 rounded-3xl text-lg drop-shadow-md hover:bg-sky-950 hover:text-white hover:border-transparent"
            >
              I want this Certification
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RightSection;

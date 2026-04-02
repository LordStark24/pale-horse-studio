import { Link } from "react-router-dom";

const AssessmentCard = ({ title, description, imageUrl, path, className }) => {
  return (
    <div
      className={`w-[20rem] md:h-[33rem] mx-auto  text-white rounded-xl shadow-md m-5 overflow-hidden md:max-w-xl ${className}`}
    >
      <div className="flex flex-col w-full p-4 items-center md:flex">
        <div className="w-full bg-white rounded-md flex justify-center md:flex-shrink-0">
          <img
            className="  justify-center p-2 border-black md:w-48"
            src={imageUrl}
            alt={title}
          />
        </div>
        <div className="relative p-">
          <div className="uppercase text-center h-20 tracking-wide text-white font-bold text-2xl mt-5 px-2">
            {title}
          </div>

          <p className="mt-2 h-[10rem] text-white px-2 ">{description}</p>
          <div className="flex justify-center mt-8 md:mt-4 flex-nowrap pb-4 ">
            <Link
              to={path}
              href="mailto:inquire@starkagile.com"
              class=" bottom-0 right-0 inline-block bg-[#ffffff] rounded-full px-3 py-1 text-xs font-semibold text-[#13517D] mr-4 shadow-md active:bg-[#0F3F61] hover:bg-[#13517D] hover:text-white hover:border-2 hover:border-white active:shadow-none"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AssessmentCard;

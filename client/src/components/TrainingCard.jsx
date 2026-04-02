import React from "react";

const TrainingCard = ({ title, description, imageUrl }) => {
  return (
    <div className="max-w-md mx-auto bg-gradient-to-tr from-sky-800 to-sky-600 text-white rounded-xl shadow-lg m-5 overflow-hidden md:max-w-2xl">
      <div className=" md:flex">
        <div className=" md:flex-shrink-0">
          <img
            className="md:h-48 w-full object-cover justify-center items-center p-2 border-black md:w-48"
            src={imageUrl}
            alt={title}
          />
        </div>
        <div className="relative p-">
          <div className="uppercase tracking-wide text-white font-bold text-2xl mt-3 px-2">
            {title}
          </div>

          <p className="mt-2 text-gray-200 px-2 ">{description}</p>

          <div className="flex mt-8 md:mt-4 flex-nowrap pb-4 ">
            <a
              href="mailto:inquire@starkagile.com"
              class="absolute bottom-3 right-0 inline-block bg-[#ffffff] rounded-full px-3 py-1 text-xs font-semibold text-[#13517D] mr-4 shadow-md active:bg-[#0F3F61] hover:bg-[#13517D] hover:text-white hover:border-2 hover:border-white active:shadow-none"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrainingCard;

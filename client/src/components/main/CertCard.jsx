import React from "react";

const CertCard = ({ title, description, imageUrl }) => {
  return (
    <div className="max-w-[50vw] h-[70vh] md:h-48 md:max-h-auto md:mx-auto bg-gradient-to-tr from-sky-800 to-sky-600 text-white rounded-xl shadow-lg m-5 overflow-hidden md:max-w-2xl flex justify-center items-center">
      <div className=" md:flex">
        <div className="mt-10 md:mt-auto md:flex-shrink-0">
          <img
            className="md:h-48 scale-90 md:scale-100 w-full object-cover justify-center items-center p-2 pr-5 border-black md:w-48"
            src={imageUrl}
            alt={title}
          />
        </div>
        <div className="relative p-">
          <div className="uppercase tracking-wide text-white h-15 me:h-auto font-bold text-2xl mt-3 px-2">
            {title}
          </div>

          <p className="mt-5 h-60 md:h-auto md:mt-2 text-white px-2 ">
            {description}
          </p>

          <div className="flex mt-8 md:mt-4 flex-nowrap pb-4 ">
            <a
              href="mailto:inquire@starkagile.com"
              class="hidden absolute bottom-3 right-0 md:inline-block bg-white rounded-full px-3 py-1 text-xs font-semibold text-black mr-4 shadow-md hover:bg-green-950 hover:text-white focus:outline-none focus:ring focus:border-black active:bg-[#0F3F61] active:shadow-inner"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CertCard;

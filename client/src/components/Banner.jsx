import React from "react";

function Banner({ bannerImg, bannerTitle }) {
  return (
    <div className="relative sm:h-[40vh] sm:-z-20">
      <div className="relative mt-16 sm:absolute sm:mt-0">
        <img className="w-full " src={bannerImg} alt="banner_image" />

        <div className="absolute md:h-[40vh] inset-0 flex flex-col justify-center items-center ">
          <h1 className="text-center text-white text-4xl font-bold px-4 ">
            {bannerTitle}
          </h1>

          <a
            className=" max-w-fit text-white mt-5 bg-[#13517D] bg-opacity-60 border-2 w-2/3 py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#13517D] active:bg-[#0F3F61] lg:text-xl lg:w-1/3"
            href="mailto:inquire@starkagile.com"
          >
            Contact us TODAY!
          </a>
        </div>
      </div>
    </div>
  );
}

export default Banner;

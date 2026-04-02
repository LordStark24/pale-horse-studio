import React from "react";
import smPic from "../assets/SM-App-Display.png";

function MobileAppAdd() {
  return (
    <div className="flex  w-full h-full p-2 md:h-[50vh] md:p-10">
      <div className="grid grid-cols-1 md:flex md:flex-row ">
        <div className="flex w-50 justify-center items-center -rotate-12 ">
          <a href="http://starkagile.com/my/app/sm-test-prep/id1511219613">
            {" "}
            <img className="w-full" src={smPic} alt="" />
          </a>
        </div>
        <div className="flex flex-col justify-center p-10 md:p-14 lg:p-20 xl:p-28  ">
          <h1 className=" font-semibold text-2xl md:text-3xl lg:text-3xl xl:text-4xl text-[#13517D] pb-5 ">
            Make sure you are ready for your Scrum Master exam with SM Test
            Prep!
          </h1>
          <p className="flex flex-wrap text-2xl lg:text-2xl xl:text-3xl text-[#13517D]">
            Increase your confidence by evaluating your knowledge with our Scrum
            Master Test Prep App for IOS. You get three practice tests of 60
            questions each for a total of 180 questions.
          </p>
          <p className="flex flex-wrap mt-3 text-[#13517D]">
            Note: SM Test Prep is based of the 2017 version of The Scrum Guide.
          </p>
        </div>
      </div>
    </div>
  );
}

export default MobileAppAdd;

import React from "react";

function PracticesCard({ title, icon, imgSource, description }) {
  const listItems = description.map((description, index) => (
    <li key={index}>{description}</li>
  ));
  const listStyle = { listStyleType: "disc" };

  return (
    <div className="relative rounded-b-xl w-72 h-[500px] m-5 shadow-xl hover:scale-105 ease-in-out duration-300">
      <div className="absolute flex flex-wrap rounded-t-xl inset-0 bg-cover bg-center h-[200px] bg-[#13517D]">
        <div className=" h-[200px] w-full text-white justify-center items-center text-center font-bold text-xl p-5 ">
          <div className="flex justify-center mt-10 mb-3">{icon}</div>
          {title}
        </div>
        <div className="absolute top-[200px] w-full bg-white px-6 py-4 ">
          <ul
            className="flex-1 ml-5 text-gray-700 text-base min-h-[11rem]"
            style={listStyle}
          >
            {listItems}
          </ul>
        </div>
      </div>
      <div className="absolute bottom-0 rounded-b-xl flex w-full items-center justify-center bg-white h-20 px-6 pt-4 pb-10">
        <a
          href="mailto:inquire@starkagile.com"
          class="inline-block bg-[#13517D] rounded-full px-3 py-1 text-xs font-semibold text-white mr-4 mt-10 shadow-md active:bg-[#0F3F61] hover:bg-[#2874A6] active:shadow-none"
        >
          Contact us now
        </a>
      </div>
    </div>
  );
}

export default PracticesCard;

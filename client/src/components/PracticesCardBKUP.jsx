import React from "react";

function PracticesCardBKUP({ title, icon, imgSource, description }) {
  const listItems = description.map((description, index) => (
    <li key={index}>{description}</li>
  ));
  const listStyle = { listStyleType: "disc" };

  return (
    <div className="flex flex-col w-36 p-5  items-center hover:scale-110 ease-in-out duration-300">
      <div className="min-w-[20rem] max-w-[20rem] justify-between overflow-hidden rounded-lg shadow-lg ">
        <div className="flex ">
          <div className="relative bg-opacity-100  bg-[#13517D] h-[200px] w-full text-white justify-center items-center text-center font-bold text-xl p-5 ">
            <div className="flex justify-center mt-10 mb-3">{icon}</div>
            {title}
          </div>
        </div>
        <div className="h-60 bg-white px-6 py-4 ">
          <ul
            className="flex-1 ml-5 text-gray-700 text-base min-h-[11rem]"
            style={listStyle}
          >
            {listItems}
          </ul>
        </div>
        <div className="flex flex-wrap items-center justify-around bg-white h-20 px-6 pt-4 pb-10">
          <a
            href="mailto:inquire@starkagile.com"
            class="inline-block bg-[#13517D] rounded-full px-3 py-1 text-xs font-semibold text-white mr-4 shadow-md active:bg-[#0F3F61] hover:bg-[#2874A6] active:shadow-none"
          >
            Contact us now
          </a>
        </div>
      </div>
    </div>
  );
}

export default PracticesCardBKUP;

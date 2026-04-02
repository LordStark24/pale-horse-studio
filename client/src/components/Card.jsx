import React from "react";
import { Link } from "react-router-dom";

function Card({ title, pagelink, img, description, className }) {
  const listItems = description.map((description, index) => (
    <li key={index}>{description}</li>
  ));
  const listStyle = { listStyleType: "disc" };

  return (
    <div
      className={`flex flex-col items-center p-5 hover:scale-110 ease-in-out duration-300 scale-95 ${className}`}
    >
      <div className="w-full min-w-[15rem] max-w-[18rem] overflow-hidden relative rounded-lg shadow-lg">
        <div className="relative flex items-end">
          <img
            className="w-full max-h-[12rem] rounded-t-lg"
            src={img}
            alt="card_img"
          />
          <div className="absolute bottom-0 w-full bg-opacity-70 bg-[#13517D] h-25 text-white text-center font-bold text-xl p-5">
            {title}
          </div>
        </div>
        <div className="bg-white p-6">
          <ul className="text-gray-700 text-base" style={listStyle}>
            {listItems}
          </ul>
        </div>
        <div className="flex justify-around bg-white px-6 pb-4">
          <Link to={pagelink}>
            <button className="bg-[#13517D] rounded-full px-3 py-1 text-xs font-semibold text-white mr-2 hover:bg-[#2874A6] shadow-md active:bg-[#0F3F61] active:shadow-none">
              More Details
            </button>
          </Link>
          <a
            href="mailto:inquire@starkagile.com"
            className="bg-[#13517D] rounded-full px-3 py-1 text-xs font-semibold text-white shadow-md active:bg-[#0F3F61] hover:bg-[#2874A6] active:shadow-none"
          >
            Contact us now
          </a>
        </div>
      </div>
    </div>
  );
}

export default Card;

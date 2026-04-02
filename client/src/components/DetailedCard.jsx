import React from "react";

function DetailedCard({ title, subTitle, imageSRC, list, subjectHeating }) {
  const listItems = list.map((list, index) => <li key={index}>{list}</li>);

  return (
    <div className="w-full flex-col justify-center items-center text-center border-b-2 md:border-b-0 md:border-r-2 pr-4 md:w-1/3">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-600">{subTitle}</p>
        <div className="flex justify-center p-4">
          <img
            className=" border-2 border-gray-300 p-2 rounded-lg w-80 drop-shadow-2xl"
            src={imageSRC}
            alt="sectionimage"
          />
        </div>
        <div className="flex flex-col">
          <h1 className="text-xl">{subjectHeating}</h1>
          <div className="items-left">
            <h3 className="text-left mt-5">We support you with:</h3>
            <ul className="list-disc text-left pl-10">{listItems}</ul>
          </div>
        </div>
        <div>
          <button></button>
        </div>
      </div>
    </div>
  );
}

export default DetailedCard;

import React from "react";

const MoveToAgileCard = ({ icon, title, description }) => {
  return (
    <div className="flex flex-row h-fit w-[28rem] rounded-lg items-center m-5 bg-white shadow-lg">
      <div className="h-[100px] m-4 justify-center items-center ">{icon}</div>
      <div className="flex flex-col py-4 px-4">
        <h2 className="text-{#13517D} text-lg font-bold  ">{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default MoveToAgileCard;

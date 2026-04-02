import React from "react";
// import DetailedCard from "./DetailedCard";

const TransformationServices = () => {
  return (
    <div className="bg-white">
      <h1 className="text-4xl pt-10 text-center font-bold my-20 ">
        {" "}
        WE CAN SUPPORT YOUR TRANSFORMATION IN SEVERAL WAYS
      </h1>
      <div className="flex flex-wrap justify-between p-5">
        <div className="w-full flex-col justify-center items-center text-center border-b-2 mb-10 md:border-b-0 md:border-r-2 pr-4 md:w-1/3">
          <div>
            <h1 className="text-2xl font-bold">SCALED AGILE</h1>
            <p className="text-gray-600">SAFe Enterprise Transformation</p>
            <div className="flex justify-center p-4 h-[17rem]">
              <img
                className=" border-2 border-gray-300 p-2 rounded-lg w-80 drop-shadow-2xl"
                src="https://scaledagileframework.com/wp-content/uploads/2023/03/Portfolio.png"
                alt="SAFe"
              />
            </div>
            <div className="flex flex-col p-5">
              <h1 className="text-xl">
                SAFe is the leading framework for scaling Agile accross a large
                organization!
              </h1>
              <div className="items-left">
                <h3 className="text-left mt-5">We can support you with:</h3>

                <ul className="list-disc text-left pl-10">
                  <li>SAFe Implementation & Training</li>
                  <li>Lean Portfolio Management</li>
                  <li>Value Stream Mapping</li>
                  <li>Organizing teams around value</li>
                  <li>PI Planning Readiness</li>
                  <li>Roadmaps & Story Mapping</li>
                </ul>
              </div>
            </div>
            <div className="p-5 mt-5">
              <a
                href="mailto:inquire@starkagile.com"
                className="mt-5 justify-center items-center text-center text-white bg-[#427da8]  border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
              >
                Request Services
              </a>
            </div>
          </div>
        </div>
        <div className="w-full flex-col justify-center items-center text-center  border-b-2 mb-10 md:border-b-0 md:border-r-2 pr-4 md:w-1/3">
          <h1 className="text-2xl font-bold">AGILE FOR TEAMS</h1>
          <p className="text-gray-600">Scrum / Kanban Transformation</p>
          <div className="flex justify-center p-4 h-[17rem] ">
            <img
              className=" border-2 border-gray-300 w-[80%] p-2 rounded-lg drop-shadow-2xl"
              src="https://static.scrum.org/web/images/Scrumorg-Scrum-Framework-scrubbed.png"
              alt="Scrumpic"
            />
          </div>
          <div className="flex flex-col p-5">
            <h1 className="text-xl">
              Scrum, Kanban or both (Scrumban) are the most popular frameworks
              among Agile Teams.
            </h1>
            <div className="items-left">
              <h3 className="text-left mt-5">We can support you with:</h3>

              <ul className="list-disc text-left pl-10">
                <li>Agile Training (PO, SM, Team)</li>
                <li>Team transition from Waterfall to Agile</li>
                <li>Team Mobilization</li>
                <li>Story Writing / Splitting</li>
                <li>Backlog Development and Refinement</li>
                <li>Roadmaps & Story Mapping</li>
              </ul>
            </div>
          </div>
          <div className="p-5 mt-5">
            <a
              href="mailto:inquire@starkagile.com"
              className="mt-5 justify-center items-center text-center text-white bg-[#427da8]  border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
            >
              Request Services
            </a>
          </div>
        </div>
        <div className="w-full flex-col justify-center items-center text-center  border-b-2 mb-10 md:border-b-0 md:border-r-2 pr-4 md:w-1/3">
          <h1 className="text-2xl font-bold">CUSTOM FRAMEWORK</h1>
          <p className="text-gray-600">Custom Transformation</p>
          <div className="flex justify-center p-4 h-[17rem]">
            <img
              className=" border-2 border-gray-300 p-2 rounded-lg drop-shadow-2xl"
              src="https://media.istockphoto.com/id/1282375527/vector/scrum-task-board.jpg?s=612x612&w=0&k=20&c=7B97zNZGJ9DlNJal1ztF7DM9kGLgJEmCdrgcWAfSd00="
              alt="kanban"
            />
          </div>
          <div className="flex flex-col p-5">
            <h1 className="text-xl">
              When your team has evolved beyond the need for standard
              frameworks.
            </h1>
            <div className="items-left">
              <h3 className="text-left mt-5">We can support you with:</h3>

              <ul className="list-disc text-left pl-10">
                <li>Assessing team performance</li>
                <li>Developing Coaching Plans</li>
                <li>Developing new ways of working</li>
                <li>Integration with PMO / VMO / LPM</li>
                <li>Validating Agile practices</li>
                <li>Moving away from estimating</li>
              </ul>
            </div>
          </div>
          <div className="p-5 mt-5">
            <a
              href="mailto:inquire@starkagile.com"
              className="mt-5 justify-center items-center text-center text-white bg-[#427da8]  border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
            >
              Request Services
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransformationServices;

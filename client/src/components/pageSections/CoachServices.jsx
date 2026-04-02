import scrumpic from "../../assets/Support.svg";
import team from "../../assets/team.svg";
import roadmap from "../../assets/Roadmap.svg";
// import DetailedCard from "./DetailedCard";

const CoachServices = () => {
  return (
    <div className="bg-[#13517D] text-white ">
      <h1 className="text-4xl text-center font-bold my-20 pt-16 px-5  ">
        How Our Agile Coaches Can Help Your Business!
      </h1>
      <div className="flex flex-wrap justify-between p-5">
        <div className="w-full flex-col justify-center items-center text-center border-b-2 mb-10 md:border-b-0 md:border-r-2 pr-4 md:w-1/3">
          <div>
            <h1 className="text-2xl font-bold">Agile Transformation</h1>

            <div className="flex justify-center p-4 h-[17rem]">
              <img
                className=" border-2 border-gray-300 p-2 rounded-lg w-80 drop-shadow-2xl"
                src={roadmap}
                alt="SAFe"
              />
            </div>
            <div className="flex flex-col p-5">
              <h1 className="text-xl">
                Supporting the organization through the transition to Agile
                frameworks and practices.
              </h1>
              <div className="items-left">
                <h3 className="text-left mt-5">Our Agile Coaches:</h3>

                <ul className="list-disc text-left pl-10">
                  <li>Assess the current state of the organization</li>
                  <li>Develop a transformation strategy</li>
                  <li>Train teams in Agile roles</li>
                  <li>Coach teams on the framework & practices</li>
                  <li>Facilitate communication and collaboration</li>
                  <li>Monitor progress and adjust strategies</li>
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
          <h1 className="text-2xl font-bold">Enterprise Coaching</h1>

          <div className="flex justify-center p-4 h-[17rem] ">
            <img
              className=" border-2 border-gray-300 w-[80%] p-2 rounded-lg drop-shadow-2xl"
              src={scrumpic}
              alt="Scrumpic"
            />
          </div>
          <div className="flex flex-col p-5">
            <h1 className="text-xl">
              Helps the organization adopt Agile frameworks and principles by
              coaching teams, leaders, and stakeholders.
            </h1>
            <div className="items-left">
              <h3 className="text-left mt-5">Our Agile Coaches:</h3>

              <ul className="list-disc text-left pl-10">
                <li>Assess the organization's Agile maturity</li>
                <li>Develop an Agile strategy</li>
                <li>Coach Agile teams</li>
                <li>Train and mentor leaders</li>
                <li>Manage Change</li>
                <li>Measures Progress</li>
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
          <h1 className="text-2xl font-bold">Team Coaching</h1>
          <div className="flex justify-center p-4 h-[17rem]">
            <img
              className=" border-2 border-gray-300 p-2 rounded-lg drop-shadow-2xl"
              src={team}
              alt="kanban"
            />
          </div>
          <div className="flex flex-col p-5">
            <h1 className="text-xl">
              Helps Agile teams improve their performance and effectiveness by
              coaching the team on Agile practices and principles.
            </h1>
            <div className="items-left">
              <h3 className="text-left mt-5">Our Agile Coaches:</h3>

              <ul className="list-disc text-left pl-10">
                <li>Teach Agile principles and practices</li>
                <li>Identify areas for improvement</li>
                <li>Encourage continuous improvement</li>
                <li>Support the team's Agile adoption</li>
                <li>Encourage team collaboration</li>
                <li>Helps to remove obstacles</li>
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

export default CoachServices;

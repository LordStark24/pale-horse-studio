import { Link } from "react-router-dom";
import UdemyPM from "../assets/saam_cover2.png";

function UdemyAdd() {
  return (
    <div className="bg-gradient-to-tr from-sky-900 to-sky-500  overflow-hidden flex  w-full h-full p-2 md:h-[50vh] md:p-10">
      <div className="grid grid-cols-1 md:py-2 md:flex md:flex-row ">
        <div className="flex w-full text-center items-center md:text-left md:items-start md:w-2/3 flex-col justify-center p-5 my-5 md:p-14 lg:p-20 xl:p-28  ">
          <h1 className="font-bold text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white pb-5 ">
            Coming Soon - Agile Mentor Certification Course
          </h1>
          <p className="flex flex-wrap text-xl md:text-2xl  text-white">
            Learn everything you need to know to pass the Agile Mentor
            Certification with our on-demand course.
          </p>{" "}
          <p className="flex flex-wrap text-xl mt-3 md:text-2xl  text-white">
            {" "}
            Request a discount code NOW to be one of the first to get the course
            at a great price when it becomes available!
          </p>
          <Link
            to="/discount-request"
            className="mt-5 justify-center items-center text-center text-white bg-[#427da8] bg-opacity-60 border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
          >
            Request Discount Code
          </Link>
          {/* <a
            href="mailto:udemy@starkagile.com"
            className="mt-5 justify-center items-center text-center text-white bg-[#427da8] bg-opacity-60 border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
          >
            Request Discount Code
          </a> */}
        </div>
        <div className="flex p-5 md:p-0 md:w-1/3 justify-center items-center rotate-12 ">
          <img
            className="w-full  md:scale-125 rounded-xl overflow-hidden "
            src={UdemyPM}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default UdemyAdd;

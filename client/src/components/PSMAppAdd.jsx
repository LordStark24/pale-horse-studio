import { Link } from "react-router-dom";
import psm from "../assets/PSMApp/PSMAppCover.png";
import pspoAppStore from "../assets/downloadApps/downloadIOS.png";
import pspoAndroid from "../assets/downloadApps/downloadAndroid.png";

function PSMAppAdd() {
  return (
    <div className="bg-gradient-to-tr from-sky-900 to-sky-500  overflow-hidden flex  w-full h-full p-2 md:h-[50vh] md:p-10">
      <div className="grid grid-cols-1 md:py-2 md:flex md:flex-row ">
        <div className="flex w-full text-center items-center md:text-left md:items-start md:w-2/3 flex-col justify-center p-5 my-5 md:p-14 lg:p-20 xl:p-28  ">
          <h1 className="font-bold text-3xl md:text-2xl lg:text-3xl xl:text-4xl text-white pb-5 ">
            Get the Ultimate PSM Test Preparation App!
          </h1>
          <p className="flex flex-wrap text-xl md:text-2xl  text-white">
            Excited to announce the launch of our new app designed to help you
            take your PSM-I and PSM-II certifications with a low one-time cost.
          </p>{" "}
          <div className="flex flex-col mt-5 md:flex-row">
            <Link
              to="https://apps.apple.com/ca/app/psm-prep/id6504202804?ppid=a2279d27-aebe-4186-8181-4cdc820b69ea"
              className="items-center"
            >
              <img
                src={pspoAppStore}
                alt="download_for_IOS"
                className="mx-2 sm:mt-0 sm:h-[7vh]"
              />
            </Link>
            <Link
              to="https://play.google.com/store/apps/details?id=com.starkagile.psmprep"
              className=" items-center"
            >
              <img
                src={pspoAndroid}
                alt="download_for_IOS"
                className="mx-2 sm:mt-0 sm:h-[7vh]"
              />
            </Link>
            <Link
              to="/psm-prep"
              className="my-auto mx-2 justify-center  items-center text-center text-white bg-[#427da8] bg-opacity-60 border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
            >
              Learn More
            </Link>
          </div>
          {/* <a
            href="mailto:udemy@starkagile.com"
            className="mt-5 justify-center items-center text-center text-white bg-[#427da8] bg-opacity-60 border-2 w-fit py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#eef1f4] hover:text-[#13517D] active:bg-[#0F3F61] lg:text-xl"
          >
            Request Discount Code
          </a> */}
        </div>
        <div className="flex p-5 md:p-0 md:w-1/3 justify-center items-center  ">
          <img
            className="w-full md:scale-100 rounded-xl overflow-hidden "
            src={psm}
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default PSMAppAdd;

import React from "react";
import psmIcon from "../assets/PSMApp/psmApp.png";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import pspoAppStore from "../assets/downloadApps/downloadIOS.png";
import pspoAndroid from "../assets/downloadApps/downloadAndroid.png";

const SPMAppPage = () => {
  return (
    <div className="">
      <Navbar className={"bg-black"} />
      <div className="flex flex-col justify-center mt-28 mx-10">
        <h1 className="text-4xl text-center sm:text-5xl md:text-6xl font-bold">
          Introducing the Ultimate PSM Test Preparation App
        </h1>
        <h2 className="text-3xl mt-8 text-center sm:text-4xl md:text-5xl font-bold">
          PSM Test Prep
        </h2>
      </div>
      <div className="flex flex-col md:flex-row md:flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-center justify-center">
          <div className="flex item">
            <img
              src={psmIcon}
              alt="PSM Test Prep Icon"
              className="px-10 mt-5 sm:mt-0 sm:h-[35vh]"
            />
          </div>
          <div className="flex flex-col items-center justify-center mt-3">
            <a
              href="https://apps.apple.com/ca/app/psm-prep/id6504202804"
              className="py-5"
            >
              <img
                src={pspoAppStore}
                alt="download_for_IOS"
                className="px-10 mt-5 sm:mt-0 sm:h-[7vh]"
              />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.starkagile.psmprep"
              className=""
            >
              <img
                src={pspoAndroid}
                alt="download_for_IOS"
                className="px-10 mt-5 sm:mt-0 sm:h-[7vh]"
              />
            </a>
            {/* <a
              href="https://apps.apple.com/ca/app/psm-prep/id6504202804?ppid=a2279d27-aebe-4186-8181-4cdc820b69ea#:~:text=View%20in-,Mac,-App%20Store"
              className="text-lg text-white bg-sky-800 hover:bg-green-300 hover:text-black shadow-md rounded-xl px-10 py-2"
            >
              Get for IOS
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.starkagile.psmprep"
              className="text-lg mt-2 text-white bg-sky-800 hover:bg-green-300 hover:text-black shadow-md rounded-xl px-10 py-2"
            >
              Get for Android
            </a> */}
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mx-5 mt-10 sm:mt-20 mb-20">
          <div className="p-6 bg-white shadow-lg rounded-lg">
            <p className="text-lg mb-4">
              Are you ready to take the Professional Scrum Master (PSM-I or
              PSM-II) certification exam? Look no further! Our PSM Test Prep app
              is your ultimate companion on the journey to becoming a
              Professional Scrum Master. With a comprehensive suite of features
              designed to maximize your learning and boost your confidence,
              success is just around the corner.
            </p>
            <h2 className="text-2xl font-semibold mb-2">Features:</h2>
            <ul className="list-disc pl-5 mb-4">
              <li className="mb-2">
                <strong>Three Full-Length Practice Tests:</strong> Tackle 240
                meticulously crafted questions across three complete practice
                tests. Each test aids in your preparation for the PSM -I and
                PSM-II certification exam.
              </li>
              <li className="mb-2">
                <strong>Two Distinct Modes:</strong>
                <ul className="list-inside list-decimal pl-5">
                  <li className="mb-2">
                    <strong>Learning Mode:</strong> Dive deep into each question
                    with detailed explanations of why an answer is correct or
                    incorrect. Enhance your understanding and mastery of Scrum
                    principles through an educational and interactive approach.
                  </li>
                  <li className="mb-2">
                    <strong>Test Mode:</strong> Simulate the real certification
                    test environment with a timer set for the full duration of
                    the PSM exam. Experience the pressure and time constraints
                    to build your test-taking stamina and confidence.
                  </li>
                </ul>
              </li>
              <li className="mb-2">
                <strong>Performance Tracking:</strong> Track your progress and
                see which tests you've taken before. Review your previous scores
                to identify areas for improvement and celebrate your growth.
              </li>
            </ul>
            <p className="text-lg mb-4">
              Prepare with confidence, learn with clarity, and achieve your
              certification goals with the PSM Test Prep app.
            </p>
            <p className="text-lg font-bold">
              Download now and take the first step towards becoming a certified
              Scrum Master!
            </p>
          </div>
        </div>
      </div>
      <Footer className={"bg-black"} />
    </div>
  );
};

export default SPMAppPage;

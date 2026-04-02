import { Link } from "react-router-dom";
import AssessmentScroll from "../main/AssessmentScroll";
import SafeScroll from "../main/SafeScroll";

const SaCertificationScroll = () => {
  return (
    <div className="flex bg-white px-10 md:px-0 overflow-hidden">
      <div className="text-center text-wrap w-full mt-5 text-[#13517D] my-5">
        <div className="w-full md:w-screen flex flex-col items-center text-center">
          <h1 className="font-bold text-2xl md:text-3xl md:pt-5 px-5">
            Unlock Professional Mastery with Stark Agile Certification
          </h1>
          <h1 className="font-bold text-xl sm:text-2xl mt-3 px-5">
            Your Passport to JOB READY Excellence and Industry-Standard
            Expertise
          </h1>
          <AssessmentScroll />
          <p className="text-xl md:w-4/5 pb-5 md:px-36 ">
            A certification from Stark Agile serves as an authoritative
            validation of your JOB READY expertise, not just in understanding
            the core frameworks and methodologies associated with your role, but
            also in applying industry-standard practices effectively to excel in
            your job.
          </p>
        </div>
        {/* <Link
          to="/"
          className="justify-center items-center text-center text-white bg-[#13517D] border-black border-2 w-fit py-2 px-8 rounded-3xl text-lg drop-shadow-md hover:bg-[#59a5ec] hover:text-white active:bg-[#0F3F61] "
        >
          Go to our Assessments Page to Learn More
        </Link> */}
      </div>
    </div>
  );
};

export default SaCertificationScroll;

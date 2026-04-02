import { Link } from "react-router-dom";
import AssessmentScroll from "../main/AssessmentScroll";
import SafeReverseScroll from "../main/SafeReverseScroll";
import SafeScroll from "../main/SafeScroll";

const SafeCertificationScroll = () => {
  return (
    <div className="flex bg-white md:px-0 overflow-hidden ">
      <div className="text-center text-wrap w-full text-[#13517D] my-5 md:mt-5 ">
        <div className="w-screen text-center">
          <Link to="/corp/agiletraining">
            <h1 className="font-bold text-3xl p-5">
              SAFe 6.0 Certification Courses
            </h1>
            <p className="text-xl px-5 md:px-36">
              Enrollment in a SAFe course is a prerequisite for eligibility for
              any SAFe Certification. Each SAFe course offering includes access
              to the corresponding assessment as well as a one-year membership
              to SAFe Studio, a dedicated platform featuring on-demand learning
              resources, toolkits, and facilitation guides.
            </p>

            <SafeScroll />
            <div className="hidden md:block">
              <SafeReverseScroll />
            </div>

            <p className="text-xl font-bold mt-5 px-5 md:px-0">
              Click anywhere in this section to learn more about SAFe Classes
              and Discounts
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SafeCertificationScroll;

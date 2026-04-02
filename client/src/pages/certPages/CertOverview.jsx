import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import sasc from "../../assets/hex/SASC2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import ondemand from "../../assets/online.png";
import people from "../../assets/people.png";
import selfstudy from "../../assets/selfstudy.png";

const CertOverview = () => {
  return (
    <div className="">
      {/* <Navbar
        className={"bg-gradient-to-bl from-[#13517D] to-sky-400 shadow-md"}
      /> */}
      <div className="flex justify-center mt-28">
        <h1 className="text-[60px] font-bold">Scrum Master+ Certification</h1>
      </div>
      <div className="flex flex-row">
        <div className="w-1/2 ">
          <img src={sasc} alt="" className="p-10 scale-90" />
        </div>
        <div className="flex flex-col text-left mt-10 mb-20 w-1/2">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl mr-20 mt-5 mb-10">
            Embark on a journey to Scrum mastery with our comprehensive Scrum
            Coach Assessment. This program is meticulously crafted, resting on
            the robust pillars of the Scrum Framework, and is further enhanced
            by incorporating industry best practices tailored for both product
            and project roles. It's an opportunity to deepen your expertise,
            benchmark your skills, and elevate your understanding to expert
            levels in guiding Agile teams towards excellence.
          </h3>
          <div className="">
            <h1 className="text-2xl font-bold">Recommended for:</h1>
            <ul className="text-xl list-disc mr-20 mt-5 pl-5">
              <li className="">Aspiring Scrum Masters</li>
              <li className="">
                Newcomers eager to learn about Scrum and its Agile applications
                in project and product environments.
              </li>
              <li className="">
                A solid foundation for earning your first Agile certification,
                perfect for stepping into the world of Scrum.
              </li>
              {/* <li className="">
                Enhances existing PSM or CSM certifications with practical Agile
                applications in real-world project and product settings.
              </li> */}
            </ul>
          </div>
          <div className="flex flex-row mt-10 ">
            <h2 className="text-2xl font-semibold mr-10 ">
              Ready to get your certification:
            </h2>
            <Link
              to=""
              className="text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Take Assessment
            </Link>
          </div>
        </div>
      </div>
      {/* Learning Options Section */}
      <h1 className="text-4xl text-center font-bold m-5">
        How can I prepare for the Certification Assessment?
      </h1>
      {/* Self-Paced Option */}
      <div className="flex flex-row text-center mb-20">
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">
              Self-Paced (On-Demand) Learning
            </h2>
            <div className="flex justify-center mt-5">
              <img src={ondemand} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Learn at your own pace</li>
              <li className="">24/7 access</li>
              <li className="">Expert-led Lectures</li>
              <li className="">Practice Assessment</li>
              <li className="">Supportive Learning Community</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Get the Course
              </Link>
            </div>
          </div>
        </div>
        {/* Second Row - Instructor Led */}
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">
              Instructor-Led Online Learning
            </h2>
            <div className="flex justify-center pb-10 mt-5">
              <img src={people} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Expert Guidance from a Live Instructor</li>
              <li className="">Real Life Examples</li>
              <li className="">Collaborative Environment</li>
              <li className="">Structured Learning</li>
              <li className="">Personalized Attention</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Find Availability
              </Link>
            </div>
          </div>
        </div>

        {/* Third Row - Self Study */}
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">Self Study</h2>
            <div className="flex justify-center mt-5">
              <img src={selfstudy} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Learn from our Study Guide</li>
              <li className="">Covers all the material for the Assessment</li>
              <li className="">Includes One Practice Assessment</li>
              <li className="">Great companion to the online course</li>
              <li className="">Manage your learning journey</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black  rounded-xl px-4 py-2"
              >
                Get the Self Study Guide
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* this next line is for the line separator at the bottom of the section */}
      <div className=" border-b-2 border-sky-900 mx-60"></div>
      <div className="">
        <SaCertificationScroll />
      </div>
    </div>
  );
};
export default CertOverview;

import React, { useEffect, useRef } from "react";
import "../../index.css"; // Make sure to import your stylesheet if it's not globally applied

import AssessmentCard from "./AssessmentCard";
import SAPM from "../../assets/hex/SAPM2.png";
import SAAM from "../../assets/hex/SAAM2.png";
import SASC from "../../assets/hex/SASC2.png";
import SAAP from "../../assets/hex/SAAP2.png";

const AssessmentScroll = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      let scrollLeft =
        containerRef.current.scrollWidth - containerRef.current.offsetWidth;
      containerRef.current.scrollLeft = scrollLeft; // Initialize scroll position

      const interval = setInterval(() => {
        if (containerRef.current) {
          scrollLeft -= 0.5;

          if (scrollLeft <= 0) {
            scrollLeft =
              containerRef.current.scrollWidth -
              containerRef.current.offsetWidth;
          }

          containerRef.current.scrollLeft = scrollLeft;
        }
      }, 10);

      return () => clearInterval(interval);
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className="text-left lg:mx-20 overflow-x-auto overflow-y-hidden h-full flex flex-wrap justify-center"
    >
      <div className="flex-none p-5 ">
        <AssessmentCard
          title="Scrum Master+"
          description="Achieve Mastery in Scrum: Complete Our Scrum Master+ Assessment,  Built on the Foundations of the Scrum Framework and Augmented with Industry Best Practices for Product and Project Roles."
          imageUrl={SASC}
          buttonText="Request a quote"
          className={
            "bg-gradient-to-tr from-[#13517d] to-sky-700 hover:scale-110 ease-in-out duration-300"
          }
          path={"/certification/sasc"}
        />
      </div>

      <div className="flex-none p-5 ">
        <AssessmentCard
          title="Agile Mentor"
          description="Become a Certified Agile Mentor: Take Our Assessment Focused on the Essential Knowledge, Principles, and Practices of Agile to Elevate Your Career."
          imageUrl={SAAM}
          buttonText="Request a quote"
          className={
            "bg-gradient-to-tr from-[#ff981a] to-[#e58817] hover:scale-110 ease-in-out duration-300"
          }
          path={"/certification/saam"}
        />
      </div>

      <div className="flex-none p-5 ">
        <AssessmentCard
          title="Agile Practices"
          description="Boost your professional portfolio by demonstrating your expertise and comprehensive understanding of industry-recognized Agile practices through this certification."
          imageUrl={SAAP}
          buttonText="Request a quote"
          className={
            "bg-gradient-to-tr from-[#00b423] to-green-700 hover:scale-110 ease-in-out duration-300"
          }
          path={"/certification/saap"}
        />
      </div>
      <div className="flex-none p-5">
        <AssessmentCard
          title="Project Management "
          description="Elevate Your Career: Take Our Project Management Assessment for Certification, Grounded in the Project Management Life-Cycle Methodology and Adapted to Real-World Practices. "
          imageUrl={SAPM}
          buttonText="Request a quote"
          className={
            "bg-gradient-to-tr from-[#00c9c7] to-[#00b4b3] hover:scale-110 ease-in-out duration-300"
          }
          path={"/certification/sapm"}
        />
      </div>
    </div>
  );
};

export default AssessmentScroll;

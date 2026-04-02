import React, { useEffect, useRef } from "react";
import "../../index.css"; // Make sure to import your stylesheet if it's not globally applied

import CertCard from "./CertCard";
import SA from "../../assets/SA6.png";
import RTE from "../../assets/RTE6.png";
import POPM from "../../assets/POPM6.png";
import SP from "../../assets/SP6.png";
import SSM from "../../assets/SSM6.png";

const SafeReverseScroll = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (containerRef.current) {
      let scrollLeft =
        containerRef.current.scrollWidth - containerRef.current.offsetWidth;
      containerRef.current.scrollLeft = scrollLeft; // Initialize scroll position

      const interval = setInterval(() => {
        if (containerRef.current) {
          scrollLeft -= 0.4;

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
      className="scroll-container scale-75 md:scale-100 text-left overflow-x-auto overflow-y-hidden h-full md:h-[250px] flex flex-nowrap"
    >
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Agilist"
          description="Two-day training program that provides attendees with the knowledge and skills required to become a Certified SAFe Agilist. The course covers the Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SA}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="Release Train Engineer (RTE)"
          description="Three-day training program. RTEs are responsible for leading and facilitating Agile Release Trains (ARTs), which are teams of Agile teams that work together to deliver a common solution."
          imageUrl={RTE}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="SAFe Product Owner"
          description="Two-day program that provides attendees with the knowledge and skills needed to become effective product owners and product managers in the SAFe Agile environment."
          imageUrl={POPM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Scrum Master"
          description="Two-day program that provides attendees with the knowledge and skills needed to become an effective Scrum Master in the Scaled Agile Framework (SAFe) environment."
          imageUrl={SSM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Practitioner"
          description="Two-day program designed for Agile teams in the Scaled Agile Framework (SAFe) environment. The course covers the key components of SAFe, including Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SP}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none  p-5">
        <CertCard
          title="SAFe Agilist"
          description="Two-day training program that provides attendees with the knowledge and skills required to become a Certified SAFe Agilist. The course covers the Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SA}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="Release Train Engineer (RTE)"
          description="Three-day training program. RTEs are responsible for leading and facilitating Agile Release Trains (ARTs), which are teams of Agile teams that work together to deliver a common solution."
          imageUrl={RTE}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="SAFe Product Owner"
          description="Two-day program that provides attendees with the knowledge and skills needed to become effective product owners and product managers in the SAFe Agile environment."
          imageUrl={POPM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Scrum Master"
          description="Two-day program that provides attendees with the knowledge and skills needed to become an effective Scrum Master in the Scaled Agile Framework (SAFe) environment."
          imageUrl={SSM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Practitioner"
          description="Two-day program designed for Agile teams in the Scaled Agile Framework (SAFe) environment. The course covers the key components of SAFe, including Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SP}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none  p-5">
        <CertCard
          title="SAFe Agilist"
          description="Two-day training program that provides attendees with the knowledge and skills required to become a Certified SAFe Agilist. The course covers the Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SA}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="Release Train Engineer (RTE)"
          description="Three-day training program. RTEs are responsible for leading and facilitating Agile Release Trains (ARTs), which are teams of Agile teams that work together to deliver a common solution."
          imageUrl={RTE}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="SAFe Product Owner"
          description="Two-day program that provides attendees with the knowledge and skills needed to become effective product owners and product managers in the SAFe Agile environment."
          imageUrl={POPM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Scrum Master"
          description="Two-day program that provides attendees with the knowledge and skills needed to become an effective Scrum Master in the Scaled Agile Framework (SAFe) environment."
          imageUrl={SSM}
          buttonText="Request a quote"
        />
      </div>
      <CertCard
        title="SAFe Practitioner"
        description="Two-day program designed for Agile teams in the Scaled Agile Framework (SAFe) environment. The course covers the key components of SAFe, including Agile Manifesto, Lean-Agile principles, and the SAFe framework."
        imageUrl={SP}
        buttonText="Request a quote"
      />
      <div className="flex-none  p-5">
        <CertCard
          title="SAFe Agilist"
          description="Two-day training program that provides attendees with the knowledge and skills required to become a Certified SAFe Agilist. The course covers the Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SA}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="Release Train Engineer (RTE)"
          description="Three-day training program. RTEs are responsible for leading and facilitating Agile Release Trains (ARTs), which are teams of Agile teams that work together to deliver a common solution."
          imageUrl={RTE}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5 ">
        <CertCard
          title="SAFe Product Owner"
          description="Two-day program that provides attendees with the knowledge and skills needed to become effective product owners and product managers in the SAFe Agile environment."
          imageUrl={POPM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Scrum Master"
          description="Two-day program that provides attendees with the knowledge and skills needed to become an effective Scrum Master in the Scaled Agile Framework (SAFe) environment."
          imageUrl={SSM}
          buttonText="Request a quote"
        />
      </div>
      <div className="flex-none p-5">
        <CertCard
          title="SAFe Practitioner"
          description="Two-day program designed for Agile teams in the Scaled Agile Framework (SAFe) environment. The course covers the key components of SAFe, including Agile Manifesto, Lean-Agile principles, and the SAFe framework."
          imageUrl={SP}
          buttonText="Request a quote"
        />
      </div>
    </div>
  );
};

export default SafeReverseScroll;

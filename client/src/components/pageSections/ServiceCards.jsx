import React from "react";
import Card from "../Card";
import training from "../../assets/trainingmini.jpg";
import transformation from "../../assets/transformationmini.jpg";
import coaching from "../../assets/coachmini.jpg";
import team from "../../assets/teammini.jpg";
import lowerHex from "../../assets/hex/sagrad01.png";
import { Link } from "react-router-dom";

function ServiceCards({ className }) {
  return (
    <div
      className={`relative flex flex-col justify-center w-full overflow-hidden ${className}`}
    >
      <div className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-center pt-5">
        <h1 className="font-bold text-white p-10">
          We Support your Organization with:
        </h1>
      </div>
      <div className="flex flex-row flex-wrap lg:flex-nowrap items-center justify-center pt-15 pb-20 px-10">
        <Card
          img={transformation}
          title="Agile Transformation"
          className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4"
          description={[
            <Link to="/corp/agiletransformation">
              Moving to SAFe, Scrum, Nexus, Kanban, Other...
            </Link>,
            <Link to="/corp/agiletransformation">
              Customized Framework for Your Organization
            </Link>,
            <Link to="/corp/agiletransformation">
              Changing Agile Frameworks
            </Link>,
            <Link to="/corp/agiletransformation">
              Forming Center of Excellence & Community of Practice
            </Link>,
          ]}
          pagelink="/corp/agiletransformation"
        />
        <Card
          img={coaching}
          title="Agile Coaching"
          className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4"
          description={[
            <Link to="/corp/agilecoaching">
              Supporting Leaders through Agile Change
            </Link>,
            <Link to="/corp/agilecoaching">
              Supporting teams through the Agile events
            </Link>,
            <Link to="/corp/agilecoaching">Prepare coaching plans</Link>,
            <Link to="/corp/agilecoaching">Develop high-performing teams</Link>,
          ]}
          pagelink="/corp/agilecoaching"
        />
        <Card
          img={training}
          title="Agile Skills Development"
          className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4"
          description={[
            <Link to="/corp/agilecoaching">Event Facilitation</Link>,
            <Link to="/corp/agilecoaching">
              User Story Writing & Splitting
            </Link>,
            <Link to="/corp/agilecoaching">Estimation Techniques</Link>,
            <Link to="/corp/agilecoaching">Team Agreements, DoR & DoD</Link>,
            <Link to="/corp/agilecoaching">
              Using Agile Tools (Jira, Confluence, etc)
            </Link>,
          ]}
          pagelink="/corp/agilecoaching"
        />
        <Card
          img={team}
          title="Training & Certification"
          className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4"
          description={[
            <Link to="/quizpage">Prepare for your SM Interview</Link>,
            "Agile Practitioner Certification by Stark Agile (Coming Soon)",
            "Project Management Life-Cycle Certification by Stark Agile (Coming Soon)",
            <Link to="/corp/agiletraining">SAFe Certification</Link>,
          ]}
          pagelink="/corp/agiletraining"
        />
      </div>
    </div>
  );
}

export default ServiceCards;

import React from "react";
import Card from "../components/Card";
import training from "../assets/trainingmini.jpg";
import transformation from "../assets/transformationmini.jpg";
import coaching from "../assets/coachmini.jpg";
import team from "../assets/teammini.jpg";
import { Link } from "react-router-dom";

function ServiceCards() {
  return (
    <div className="flex flex-col justify-center w-full">
      <div className="bg-[#13517D] text-2xl md:text-3xl lg:text-4xl xl:text-5xl text-center pt-5 ">
        <h1 className="font-bold text-white p-10 ">We Can Help You With:</h1>
      </div>
      <div className="bg-[#13517D] grid grid-cols-1 pt-15 pb-20 px-10 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <Card
          img={transformation}
          title="Agile Transformation"
          description={[
            <Link to="/agiletransformation">
              Moving to SAFe, Scrum, Nexus, Kanban, Other...
            </Link>,
            <Link to="/agiletransformation">
              Customized Framework for Your Organization
            </Link>,
            <Link to="/agiletransformation">Changing Agile Frameworks</Link>,
            <Link to="/agiletransformation">
              Forming Center of Excelence & Community of Practice{" "}
            </Link>,
          ]}
          pagelink="/agiletransformation"
        />
        <Card
          img={coaching}
          title="Agile Coaching"
          description={[
            <Link to="/coaching">Supporting Leaders through Agile Change</Link>,
            <Link to="/coaching">
              Supporting teams through the Agile events
            </Link>,
            <Link to="/coaching">Prepare coaching plans</Link>,
            <Link to="/coaching">Develop high-performing teams</Link>,
          ]}
          pagelink="/coaching"
        />
        <Card
          img={training}
          title="Agile Skills Development"
          description={[
            <Link to="/coaching">Event Facilitation</Link>,
            <Link to="/coaching">User Story Writing & Splitting</Link>,
            <Link to="/coaching">Estimation Techniques</Link>,
            <Link to="/coaching">Team Agreements, DoR & DoD</Link>,
            <Link to="/coaching">
              Using Agile Tools (Jira, Confluence, etc)
            </Link>,
          ]}
          pagelink="/training"
        />
        <Card
          img={team}
          title="Training & Certification"
          description={[
            <Link to="/quizpage">Prepare for your SM Interview</Link>,
            "Agile Practitioner Certification by Stark Agile (Coming Soon)",
            "Project ManagementLife-Cycle Certification by Stark Agile (Coming Soon)",
            <Link to="/training">SAFe Certification</Link>,
          ]}
          pagelink="/training"
        />
      </div>
    </div>
  );
}

export default ServiceCards;

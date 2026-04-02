import TrainingCard from "../../components/TrainingCard";
import SA from "../../assets/SA6.png";
import RTE from "../../assets/RTE6.png";
import POPM from "../../assets/POPM6.png";
import SP from "../../assets/SP6.png";
import SSM from "../../assets/SSM6.png";

const SafeTrainingSection = () => {
  return (
    <div className="flex flex-row flex-wrap  bg-white px-10 md:px-0 ">
      <div className="text-center text-wrap w-full text-[#13517D] my-5 sm:mt-64 md:mt-5 ">
        <h1 className="font-bold text-3xl p-5">
          Get SAFe 6.0 Certified Today!
        </h1>
        <p className="text-xl px-5 md:px-36">
          Our pricing model allows us to provide you with the lowest cost
          possible for our professional Corporate Training!
        </p>
      </div>
      <TrainingCard
        title="SAFe Agilist"
        description="Two-day training program that provides attendees with the knowledge and skills required to become a Certified SAFe Agilist. The course covers the Agile Manifesto, Lean-Agile principles, and the SAFe framework."
        imageUrl={SA}
        buttonText="Request a quote"
      />
      <TrainingCard
        title="Release Train Engineer (RTE)"
        description="Three-day training program. RTEs are responsible for leading and facilitating Agile Release Trains (ARTs), which are teams of Agile teams that work together to deliver a common solution."
        imageUrl={RTE}
        buttonText="Request a quote"
      />
      <TrainingCard
        title="SAFe Product Owner"
        description="Two-day program that provides attendees with the knowledge and skills needed to become effective product owners and product managers in the SAFe Agile environment."
        imageUrl={POPM}
        buttonText="Request a quote"
      />
      <TrainingCard
        title="SAFe Scrum Master"
        description="Two-day program that provides attendees with the knowledge and skills needed to become an effective Scrum Master in the Scaled Agile Framework (SAFe) environment."
        imageUrl={SSM}
        buttonText="Request a quote"
      />
      <TrainingCard
        title="SAFe Practitioner"
        description="Two-day program designed for Agile teams in the Scaled Agile Framework (SAFe) environment. The course covers the key components of SAFe, including Agile Manifesto, Lean-Agile principles, and the SAFe framework."
        imageUrl={SP}
        buttonText="Request a quote"
      />
    </div>
  );
};

export default SafeTrainingSection;

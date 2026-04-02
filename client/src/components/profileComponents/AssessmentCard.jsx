import smCover from "../../assets/sm.jpg";

const AssessmentCard = () => {
  return (
    <div className="container relative mt-10 w-60 h-40 bg-slate-500 shadow-xl rounded-lg hover:scale-110 ease-in-out duration-300 ">
      <h1 className="absolute top-10 left-10 text-black mt-10 text-lg">
        Stark Scrum Master
      </h1>
      <h1 className="absolute top-20 left-20 text-black mt-10 text-lg">
        CERTIFIED
      </h1>
      <div className="cover cursor-pointer">
        <img src={smCover} alt="smCover" className="cover" />
      </div>
    </div>
  );
};
export default AssessmentCard;

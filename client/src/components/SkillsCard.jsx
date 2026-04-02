const SkillsCard = ({ bgimage, image, title, description }) => {
  return (
    <div className="relative rounded-lg w-[17rem] h-96 m-5 shadow-xl hover:scale-105 ease-in-out duration-300 overflow-hidden ">
      <div className="absolute rounded-xl inset-0 bg-cover bg-center bg-gradient-to-t from-[#13517D] to-[#1C6E9C] opacity-80 h-auto w-full"></div>
      <img src={bgimage} alt="" className="h-auto w-full rounded-xl" />
      <div className="absolute inset-0 flex flex-col p-4">
        <i className="fas fa-camera-retro top-0 right-0 h-[35%] mt-5 text-white text-4xl">
          {image}
        </i>
        <h1 className="text-white text-2xl font-bold mt-4">{title}</h1>
        <p className="text-white text-sm mt-2 overflow-hidden ">
          {description}
        </p>
      </div>
    </div>
  );
};

export default SkillsCard;

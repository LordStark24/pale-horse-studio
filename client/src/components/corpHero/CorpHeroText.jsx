import image01 from "../../assets/hex/image04.png";

const CorpHeroText = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-[80vh]  p-4 overflow-hidden">
      <div className=""></div>
      <div className="relative w-full h-full">
        <div className="flex flex-col-reverse mt-16 sm:mt-0 md:flex-row-reverse items-center h-full ml-5 md:ml-40">
          <div className="relative mb-40 md:mb-10 md:w-1/2 px-4 md:p-4 md:mr-20">
            <h1 className="text-4xl mt-72 sm:mt-0 lg:text-[60px] text-white md:leading-tight">
              CORPORATE SERVICES
            </h1>
            <h3 className="text-xl mt-5 lg:text-4xl text-white md:leading-tight">
              YOUR <span className="text-white font-bold ">AGILE</span> JOURNEY
              DOESN'T HAVE TO BE A CHALLENGE!
            </h3>
            <a
              className="absolute mt-5 sm:mt-0 sm:-bottom-20  left-10 items-center text-center  bg-white  border-2 w-2/3 py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#13517D] active:bg-[#0F3F61] hover:text-white lg:text-xl lg:w-2/3"
              href="mailto:inquire@starkagile.com"
            >
              Contact us TODAY!
            </a>
          </div>
          <div className="relative w-full h-1/2 md:h-full p-4 md:w-1/2">
            <img
              src={image01}
              alt="heroimage"
              className="absolute w-72 mt-10 md:w-[550px] md:mb-10 md:mt-14 md:ml-0 md:top-28 left-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CorpHeroText;

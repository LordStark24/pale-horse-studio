import image01 from "../../assets/hex/Certs4.png";

const CertHero = () => {
  return (
    <div className="relative flex flex-wrap-reverse sm:flex-nowrap pt-36 sm:pt-0 w-full h-screen overflow-hidden sm:flex-row-reverse bg-gradient-to-bl from-[#13517D] to-sky-400 ">
      <div className="flex flex-col justify-center text-center items-center sm:text-left sm:items-start sm:mt-10 mb-32 sm:mb-10 sm:w-1/2 px-4 sm:p-4 sm:mr-20">
        <h1 className="text-3xl lg:text-4xl xl:text-[60px] text-white lg:leading-tight">
          JOB READY CERTIFICATIONS
        </h1>
        <h3 className="text-xl mt-5 md:text-2xl lg:text-4xl text-white lg:leading-tight">
          Certify Your Expertise in Agile and Project Management With Our
          Comprehensive Assessments.
        </h3>
        <a
          className="mt-5 items-center text-center bg-white  border-2 w-2/3 py-3 px-8 rounded-3xl text-sm drop-shadow-md hover:bg-[#13517D] active:bg-[#0F3F61] hover:text-white lg:text-xl lg:w-2/3"
          href="mailto:inquire@starkagile.com"
        >
          Contact us TODAY!
        </a>
      </div>
      <div className="flex p-5 ml-10 mt-20 items-center  justify-center w-full h-1/2 md:h-full  md:w-1/2">
        <img
          src={image01}
          alt="cert_image"
          className="object-contain md:object-cover"
        />
      </div>
    </div>
  );
};

export default CertHero;

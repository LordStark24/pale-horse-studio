import image01 from "../../assets/hex/image01.png";
import hat from "../../assets/logo/LogoHat.png";

const HeroText = () => {
  return (
    <div className="absolute top-0 left-0 bg-black opacity-75 w-full h-screen p-4 overflow-hidden">
      <div className="relative w-full h-full">
        <div className="flex flex-col justify-center items-center h-full ml-5">
          <img src={hat} alt="" className=" h-40" />
          <h1 className="text-4xl text-center lg:text-[60px] lg:px-42 text-white md:leading-tight md:mx-5 md:mt-5 uppercase">
            Welcome to Black Hat Casting!
          </h1>
          <h1 className="text-2xl text-center lg:text-[40px] lg:px-42 text-white md:leading-tight md:mx-5 md:mt-5 uppercase">
            Famous for our individual spell kits
          </h1>
        </div>
      </div>
    </div>
  );
};
export default HeroText;

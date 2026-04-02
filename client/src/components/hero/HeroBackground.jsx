import safill01 from "../../assets/hex/sasolid01.png";
import sagrad01 from "../../assets/hex/sagrad01.png";
import sagrad02 from "../../assets/hex/sagrad02.png";
import heroIMG from "../../assets/backgrounds/heroIMG.jpeg";

const HeroBackground = () => {
  return (
    <div className="bg-black after:left-0 top-0 h-screen flex -z-40 w-full  overflow-hidden">
      <img src={heroIMG} alt="" className=" bg-cover w-full" />
      {/* <div className="relative -z-10 flex overflow-hidden w-full h-full">
        <img
          src={safill01}
          alt="hex"
          className="absolute md:relative -z-10 left-40 h-full scale-100 md:left-[1000px] md:scale-100 md:-top-40"
        />

        <img
          src={sagrad01}
          alt="triangle2"
          className="absolute -z-30 scale-90 md:left-[300px] md:scale-75 md:top-40 lg:left-[800px] opacity-40 lg:top-10 "
        />
        <img
          src={sagrad02}
          alt="triangle3"
          className="absolute bottom-2 -left-60 opacity-20 md:relative -z-10 md:-left-[1100px] md:top-80 lg:scale-50 lg:-left-[1600px] lg:top-60"
        />
      </div> */}
    </div>
  );
};
export default HeroBackground;

import safill01 from "../../assets/hex/sasolid01.png";
import sagrad01 from "../../assets/hex/sagrad01.png";
import sagrad02 from "../../assets/hex/sagrad02.png";

const CorpHeroBackground = () => {
  return (
    <div className="left-0 top-0 h-[80vh] flex bg-gradient-to-tl from-[#13517D] to-sky-400 -z-40 w-full  overflow-hidden">
      <div className="relative -z-10 flex overflow-hidden w-full h-full">
        <img
          src={safill01}
          alt="hex"
          className="absolute md:rotate-90 md:relative -z-10 -left-40 h-full scale-80 md:-left-0 md:scale-75 md:top-10"
        />
        <img
          src={sagrad01}
          alt="triangle2"
          className="absolute -z-30 scale-90 rotate-12 md:left-[200px] md:scale-75 md:top-56 lg:left-[1450px] opacity-10  "
        />
        {/* <img
          src={sagrad02}
          alt="triangle3"
          className="absolute bottom-2 -left-60 opacity-20 md:relative -z-50 md:-left-[350px] md:-top-20 lg:scale-50"
        /> */}
      </div>
    </div>
  );
};
export default CorpHeroBackground;

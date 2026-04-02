import HeroBackground from "./HeroBackground";
import HeroText from "./HeroText";

const Hero1 = () => {
  return (
    <div className="flex w-full h-full overflow-hidden">
      <HeroBackground />
      <HeroText />
    </div>
  );
};

export default Hero1;

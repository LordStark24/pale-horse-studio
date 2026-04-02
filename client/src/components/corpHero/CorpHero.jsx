import CorpHeroBackground from "./CorpHeroBackground";
import CorpHeroText from "./CorpHeroText";

const CorpHero = () => {
  return (
    <div className="relative flex w-full h-[80vh] overflow-hidden">
      <CorpHeroBackground />
      <CorpHeroText />
    </div>
  );
};

export default CorpHero;

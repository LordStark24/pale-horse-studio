import CorpHero from "../components/corpHero/CorpHero";
import MoveToAgileSection from "../components/pageSections/MoveToAgileSection";

import ServiceCards from "../components/pageSections/ServiceCards";

const CorpMainPage = () => {
  return (
    <div className="">
      <CorpHero />
      <ServiceCards
        className={"bg-gradient-to-bl from-[#13517D] to-sky-400 "}
      />
      <MoveToAgileSection />
    </div>
  );
};
export default CorpMainPage;

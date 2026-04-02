import Banner from "../components/Banner";
import bgimage from "../assets/CoachingBanner.jpg";
import CoachCards from "../components//pageSections/CoachCardsSection";
import CoachServices from "../components/pageSections/CoachServices";
import PracticesSection from "../components/pageSections/PracticesSection";

// import LogoBottom from "../components/LogoBottom";

const coaching = () => {
  return (
    <div>
      <Banner bannerImg={bgimage} bannerTitle="AGILE COACHING" />
      <CoachCards />
      <CoachServices />
      <PracticesSection />
      {/* <LogoBottom /> */}
    </div>
  );
};

export default coaching;

import Banner from "../components/Banner";
import bannerImg from "../assets/TeamsBanner.jpg";
import PracticesSection from "../components/pageSections/PracticesSection";

function SkillsPage() {
  return (
    <div className="">
      <Banner bannerImg={bannerImg} bannerTitle="SKILLS DEVELOPMENT" />
      <PracticesSection />
    </div>
  );
}

export default SkillsPage;

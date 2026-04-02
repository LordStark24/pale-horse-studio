import Banner from "../components/Banner";
import bannerImg from "../assets/TrainingBanner.jpg";
import SafeTrainingSection from "../components/pageSections/SafeTrainingSection";
import UdemyAdd from "../components/UdemyAdd";
import LogoBottom from "../components/LogoBottom";

const training = () => {
  return (
    <div>
      <Banner bannerImg={bannerImg} bannerTitle="TRAINING" />
      <SafeTrainingSection />
      <UdemyAdd />
      <LogoBottom />
    </div>
  );
};

export default training;

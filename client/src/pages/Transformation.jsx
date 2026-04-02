import Banner from "../components/Banner";
import tranHeroImg from "../assets/TransformationBanner.jpg";
import TransformationServices from "../components/pageSections/TransformationServices";

const transformation = () => {
  return (
    <div>
      <Banner bannerImg={tranHeroImg} bannerTitle="AGILE TRANSFORMATION" />

      <TransformationServices />
    </div>
  );
};

export default transformation;

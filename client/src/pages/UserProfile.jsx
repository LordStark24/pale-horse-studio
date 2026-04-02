import UserProfileInfo from "../components/UserProfileInfo";
import AssessmentsPurchased from "../components/profileComponents/AssessmentsPurchased";
import CertsAchieved from "../components/profileComponents/CertsAchieved";
import StudyGuidesPurchased from "../components/profileComponents/StudyGuidePurchased";
import UserHeading from "../components/profileComponents/UserHeading";

const UserProfile = () => {
  return (
    <div className="">
      <UserHeading />
      <UserProfileInfo />
      <CertsAchieved />
      <StudyGuidesPurchased />
      <AssessmentsPurchased />
    </div>
  );
};

export default UserProfile;

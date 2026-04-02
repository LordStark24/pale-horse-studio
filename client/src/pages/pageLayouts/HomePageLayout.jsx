import { Outlet } from "react-router-dom";
import ScrollToTop from "../../components/ScrollToTop";

const HomePageLayout = () => {
  return (
    <div>
      <ScrollToTop />
      <Outlet />
    </div>
  );
};

export default HomePageLayout;

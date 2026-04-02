import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar";

const QuizLayout = () => {
  return (
    <div>
      {/* <Navbar
        className={"bg-gradient-to-bl from-[#13517D] to-sky-400 shadow-md"}
      /> */}
      <Outlet />
    </div>
  );
};
export default QuizLayout;

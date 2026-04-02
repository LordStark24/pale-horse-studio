import { Link, useRouteError } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Error = () => {
  const error = useRouteError();
  console.log(error);
  return (
    <div className="">
      <Navbar className={"bg-black"} />
      <div className="sm:h-[60vh] mt-28 sm:mt-20 flex flex-col items-center justify-center text-center ">
        <h1 className="text-4xl">OH NO! LOOKS LIKE SOMETHING WENT WRONG!</h1>
        <Link to="/">
          <h3 className=" text-blue-600 mb-20 mt-10">
            Please click here to return to the main page!
          </h3>
        </Link>
      </div>
      <Footer className={"bg-black"} />
    </div>
  );
};
export default Error;

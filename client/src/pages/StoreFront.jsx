import { Link } from "react-router-dom";
import { HiArrowDownTray } from "react-icons/hi2";
import { TbCircleCheckFilled } from "react-icons/tb";
import { BiLeaf } from "react-icons/bi";
import { IoMdCheckboxOutline } from "react-icons/io";
import Navbar from "../components/Navbar";

const perks = [
  {
    name: "Instant Delivery",
    Icon: HiArrowDownTray,
    description: "Download your items right away",
  },
  {
    name: "High Quality",
    Icon: IoMdCheckboxOutline,
    description:
      "Every item on our platform is verified by our team to ensure our highest quality standards ",
  },
  {
    name: "For the planet",
    Icon: BiLeaf,
    description: "We care about the planet ",
  },
];

const StoreFront = () => {
  return (
    <>
      <Navbar className={"bg-sky-500 shadow-md sticky top-0"} />
      <div className="mx-auto w-full max-w-screen-xl max-h-screen px-2.5 md:px-20">
        <div className="py-20 mx-auto text-center flex flex-col items-center max-w-3xl">
          <h1 className="text-4xl md:text-[64px] tracking-tight font-bold">
            Welcome to our Store
          </h1>
          <h2 className="test-black text-4xl md:text-[64px] tracking-tight font-bold md:mt-5">
            Brows our <span className="text-sky-500">digital assets</span>
          </h2>
          <p className="mt-6 text-lg max-w-prose text-gray-500">
            Every item on our platform is verified by our team to ensure our
            highest quality standards.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 ">
            <Link
              href="/store/products"
              className="bg-sky-500 hover:bg-gray-100 py-2 px-4 rounded-md text-white hover:text-black font-semibold shadow-md"
            >
              Brows Trending
            </Link>
            <button className="bg-transparent py-2 px-4 rounded-md hover:bg-gray-100  hover:shadow-md">
              Our quality promise &rarr;
            </button>
          </div>
        </div>
      </div>
      <section className="border-t border-gray-200 bg-gray-50 h-screen">
        <div className="py-20">
          <div className="grid grid-cols-1 gap-y-12 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-0">
            {perks.map((perk) => (
              <div
                key={perk.name}
                className="text-center md:flex md:items-start md:text-left lg:block lg:text-center"
              >
                <div className="md:flex-shrink-0 flex justify-center">
                  <div className="h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-900">
                    <div className="flex justify-center items-center h-full">
                      {<perk.Icon className="w-1/3 h-1/3" />}
                    </div>
                  </div>
                </div>

                <div className="mt-6 md:ml-4 md:mt-0 lg:ml-0 lg:mt-6 ">
                  <h3 className=" text-base font-medium text-gray-900">
                    {perk.name}
                  </h3>
                  <p className="mt-3 text-sm text-gray-400 px-20 md:px-10">
                    {perk.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
export default StoreFront;

import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../../components/store/CartContext";
import { Link } from "react-router-dom";
import ondemand from "../../../assets/online.png";
import people from "../../../assets/people.png";
import selfstudy from "../../../assets/selfstudy.png";
import productsData from "../../../data/products.json";

function SaapOptions() {
  const { addToCart, toggleSidebar } = useContext(CartContext);

  // Function to add a product by type
  const addProductToCartById = (productId) => {
    const product = productsData.find((p) => p.id === productId);
    if (product) {
      addToCart(product);
      toggleSidebar(); // This will open the sidebar
    }
  };

  useEffect(() => {
    const optionCards = document.querySelectorAll(".option-card");
    const maxHeight = Math.max(
      ...Array.from(optionCards).map((card) => card.offsetHeight)
    );
    optionCards.forEach((card) => {
      card.style.height = `${maxHeight}px`;
    });
  }, []);

  return (
    <div className="">
      <h1 className="text-3xl mx-3 sm:text-4xl text-center font-bold mb-10">
        How can I prepare for the Certification Assessment?
      </h1>
      <div className="flex flex-col sm:flex-row text-center sm:mb-20">
        {/* Self-Paced Option */}
        <div className="flex flex-col min-h-[700px] w-full sm:w-1/3 border-b-2 sm:border-b-0 border-r-0 sm:border-r-2 border-sky-900 option-card">
          <div className="text-center px-2 sm:mx-10">
            <h2 className="text-2xl font-semibold mt-5 min-h-[75px]">
              Self-Paced (On-Demand) Learning
            </h2>
            <div className="flex justify-center mt-5 min-h-[250px]">
              <img src={ondemand} alt="on-demand_icon" className="px-10" />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5 min-h-[350px]">
              <li className="">Learn at your own pace</li>
              <li className="">24/7 access</li>
              <li className="">Expert-led Lectures</li>
              <li className="">Practice Assessment</li>
              <li className="">Supportive Learning Community</li>
            </ul>
            <h3 className="text-xl mt-5">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5 my-5">
              <Link
                to={{
                  pathname: "/course-inquiry",
                  state: { productId: "saap" },
                }}
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
        {/* Second Row - Instructor Led */}
        <div className="flex flex-col w-full sm:w-1/3 border-b-2 sm:border-b-0 border-r-0 sm:border-r-2 border-sky-900 option-card">
          <div className="text-center px-2 sm:mx-10">
            <h2 className="text-2xl font-semibold mt-5 min-h-[75px]">
              Instructor-Led Online Learning
            </h2>
            <div className="flex justify-center pb-10 mt-5 min-h-[250px]">
              <img src={people} alt="on-demand_icon" className="px-10" />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5 min-h-[350px]">
              <li className="">Expert Guidance from a Live Instructor</li>
              <li className="">Real Life Examples</li>
              <li className="">Collaborative Environment</li>
              <li className="">Structured Learning</li>
              <li className="">Personalized Attention</li>
            </ul>
            <h3 className="text-xl mt-5">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5 my-5">
              <Link
                to="/certification/live-course-inquiry"
                className="text-white bg-sky-800 hover-bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Find Availability
              </Link>
            </div>
          </div>
        </div>

        {/* Third Row - Self Study */}
        <div className="flex flex-col w-full sm:w-1/3 border-b-2 border-sky-900 sm:border-b-0 option-card">
          <div className="text-center px-2 sm:mx-10">
            <h2 className="text-2xl font-semibold mt-5 min-h-[75px]">
              Self Study
            </h2>
            <div className="flex justify-center mt-5 min-h-[250px]">
              <img src={selfstudy} alt="on-demand_icon" className="px-10" />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5 min-h-[350px]">
              <li className="">Learn from our Study Guide</li>
              <li className="">Covers all the material for the Assessment</li>
              <li className="">Includes One Practice Assessment</li>
              <li className="">Great companion to the online course</li>
              <li className="">Manage your learning journey</li>
            </ul>
            <h3 className="text-xl mt-5">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5 my-5">
              <Link
                to="/study-guide-inquiry"
                className="text-white bg-sky-800 hover-bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Buy Study Guide
              </Link>

              {/* <button
                onClick={() => addProductToCartById("saam-sg")}
                className="text-white bg-sky-800 hover-bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Buy Study Guide
              </button> */}
            </div>
          </div>
        </div>
      </div>
      {/* This next line is for the line separator at the bottom of the section */}
      <div className=" border-b-2 border-sky-900 mx-60"></div>
    </div>
  );
}

export default SaapOptions;

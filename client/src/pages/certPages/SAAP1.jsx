import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import { Link } from "react-router-dom";
import saap from "../../assets/hex/SAAP2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import ondemand from "../../assets/online.png";
import people from "../../assets/people.png";
import selfstudy from "../../assets/selfstudy.png";
import productsData from "../../data/products.json";

const SAAP1 = () => {
  const { addToCart, toggleSidebar } = useContext(CartContext);
  const [productPrice, setProductPrice] = useState(null);

  // Function to add a product by type
  const addProductToCartById = (productId) => {
    const product = productsData.find((p) => p.id === productId);
    if (product) {
      addToCart(product);
      toggleSidebar(); // This will open the sidebar
    }
  };

  useEffect(() => {
    // Fetch and set the price
    const product = productsData.find((p) => p.id === "saap-a");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-[60px] font-bold">Agile Practices Certification</h1>
      </div>
      <div className="flex flex-row">
        <div className=" flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={saap} alt="" className="px-10 h-[35vh]" />
          </div>

          <div className="flex flex-row items-center justify-center mt-3">
            {/* <h2 className="text-2xl font-semibold mr-10 flex justify-center items-center text-center">
              {productPrice !== null
                ? `$${productPrice.toFixed(2)}`
                : "Loading..."}
            </h2> */}
            <button
              onClick={() => addProductToCartById("saap-a")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy assessment
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl mr-20 mt-5 mb-10">
            Elevating your professional portfolio can be a game-changer in
            today's competitive landscape, and this is precisely what our Agile
            certification offers. By demonstrating a comprehensive understanding
            of industry-recognized Agile practices, this certification cements
            your status as an expert in the field. It's an invaluable asset for
            anyone looking to showcase their proficiency in Agile practices to
            current or prospective employers. Whether you're a project manager,
            a product owner, scrum master or part of an Agile team, this
            certification will signal your commitment to excellence and
            continuous improvement in the realm of Agile ways of working.
          </h3>
          <div className="">
            <h1 className="text-2xl font-bold">Details of Assessment:</h1>
            <ul className="ml-5 list-disc flex flex-row">
              <li className="text-xl ml-3 mr-3">$24.99 + Tax per Attempt</li>
              <li className="text-xl ml-3 mr-3">Passing score: 80%</li>
              <li className="text-xl ml-3 mr-3">No time limit</li>
              <li className="text-xl ml-3 mr-3">Format: Multiple Choice</li>
            </ul>
          </div>
          <div className="mt-5">
            <h1 className="text-2xl font-bold">Recommended for:</h1>
            <ul className="text-xl list-disc mr-20 mt-5 pl-5">
              <li className="">
                Aimed for any professional working within Agile frameworks who
                seeks to enhance their understanding and execution of Agile
                practices.
              </li>
              <li className="">
                Perfect for Agile team members aiming to master the effective
                implementation of Agile practices.
              </li>
              <li className="">
                For professionals who already have a foundational Agile
                certification and are looking to build upon their existing
                qualifications with advanced expertise.
              </li>
              {/* <li className="">
                Enhances existing PSM or CSM certifications with practical Agile
                applications in real-world project and product settings.
              </li> */}
            </ul>
          </div>
          <div className="flex flex-row mt-10 ">
            {/* <Link //initial link that goes directly to the assessment intro page. 
              to={`/assessment/saap`}
              state={{ assessmentId: "saap" }}
              className="text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Take Assessment
            </Link> */}
          </div>
        </div>
      </div>
      {/* Learning Options Section */}
      <h1 className="text-4xl text-center font-bold m-5">
        How can I prepare for the Certification Assessment?
      </h1>
      {/* Self-Paced Option */}
      <div className="flex flex-row text-center mb-20">
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">
              Self-Paced (On-Demand) Learning
            </h2>
            <div className="flex justify-center mt-5">
              <img src={ondemand} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Learn at your own pace</li>
              <li className="">24/7 access</li>
              <li className="">Expert-led Lectures</li>
              <li className="">Practice Assessment</li>
              <li className="">Supportive Learning Community</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Get the Course
              </Link>
            </div>
          </div>
        </div>
        {/* Second Row - Instructor Led */}
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">
              Instructor-Led Online Learning
            </h2>
            <div className="flex justify-center pb-10 mt-5">
              <img src={people} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Expert Guidance from a Live Instructor</li>
              <li className="">Real Life Examples</li>
              <li className="">Collaborative Environment</li>
              <li className="">Structured Learning</li>
              <li className="">Personalized Attention</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Find Availability
              </Link>
            </div>
          </div>
        </div>

        {/* Third Row - Self Study */}
        <div className="flex flex-col w-1/3 border-r-2 border-sky-900">
          <div className="text-center px-2 mx-10">
            <h2 className="text-2xl font-semibold mt-5">Self Study</h2>
            <div className="flex justify-center mt-5">
              <img src={selfstudy} alt="on-demand_icon" className="px-10 " />
            </div>
            <ul className="text-left list-disc pl-20 text-xl mt-5">
              <li className="">Learn from our Study Guide</li>
              <li className="">Covers all the material for the Assessment</li>
              <li className="">Includes One Practice Assessment</li>
              <li className="">Great companion to the online course</li>
              <li className="">Manage your learning journey</li>
            </ul>
            <h3 className="text-xl mt-10">
              Start your journey today and take the first step towards Stark
              Agile Certification!
            </h3>
            <div className="mt-5">
              {/* <Link
                to=""
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black  rounded-xl px-4 py-2"
              >
                Get the Self Study Guide
              </Link> */}
              <button
                onClick={() => addProductToCartById("saap-sg")}
                className="text-white bg-sky-800 hover:bg-sky-300 hover:text-black rounded-xl px-4 py-2"
              >
                Buy Study Guide
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* this next line is for the line separator at the bottom of the section */}
      <div className=" border-b-2 border-sky-900 mx-60"></div>
      <div className="">
        <SaCertificationScroll />
      </div>
    </div>
  );
};
export default SAAP1;

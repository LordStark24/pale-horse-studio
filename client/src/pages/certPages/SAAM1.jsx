import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import { Link } from "react-router-dom";
import saam from "../../assets/hex/SAAM2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import ondemand from "../../assets/online.png";
import people from "../../assets/people.png";
import selfstudy from "../../assets/selfstudy.png";
import productsData from "../../data/products.json";

const SAAM1 = () => {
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
    const product = productsData.find((p) => p.id === "sasc-a");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-[60px] font-bold">Agile Mentor Certification</h1>
      </div>
      <div className="flex flex-row">
        <div className=" flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={saam} alt="" className="px-10 h-[35vh]" />
          </div>

          <div className="flex flex-row items-center justify-center mt-3">
            {/* <h2 className="text-2xl font-semibold mr-10 flex justify-center items-center text-center">
              {productPrice !== null
                ? `$${productPrice.toFixed(2)}`
                : "Loading..."}
            </h2> */}
            <button
              onClick={() => addProductToCartById("saam-a")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy assessment
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl mr-20 mt-5 mb-10">
            Embarking on a journey to become a Certified Agile Mentor can
            significantly elevate your career, marking you as an Agile expert.
            Our comprehensive assessment is meticulously crafted to gauge your
            proficiency in the foundational knowledge, principles, and practices
            that are pivotal to Agile. By enrolling, you not only gain the
            opportunity to validate your skills but also to deepen your
            understanding of Agile. This certification goes beyond a mere
            testament to your expertise, it's a launchpad to your Agile journey.
            If you're looking to hone your abilities or establish yourself as a
            key player in the Agile community, our certification will help you
            distinguish yourself as an Agile Mentor.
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
                From team members to senior leaders, this Agile certification
                can significantly enhance your understanding of the benefits of
                Agile.
              </li>
              <li className="">
                Professionals already practicing Agile, as well as those aiming
                to enter the field, will find the certification elevates their
                understanding and execution of Agile principles and practices.
              </li>
              <li className="">
                A solid foundation for earning your first Agile certification,
                perfect for stepping into the world of Agile.
              </li>
              {/* <li className="">
                Enhances existing PSM or CSM certifications with practical Agile
                applications in real-world project and product settings.
              </li> */}
            </ul>
          </div>
          <div className="flex flex-row mt-10 ">
            {/* <Link //initial link that goes directly to the assessment intro page. 
              to={`/assessment/saam`}
              state={{ assessmentId: "saam" }}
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
                onClick={() => addProductToCartById("saam-sg")}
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
export default SAAM1;

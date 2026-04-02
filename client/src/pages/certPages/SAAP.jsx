import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import saap from "../../assets/hex/SAAP2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import productsData from "../../data/products.json";
import AssessmentOptions from "./options/SascOptions";
import SaapOptions from "./options/SaapOptions";

const SAAP = () => {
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
    const product = productsData.find((p) => p.id === "saap");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-4xl text-center sm:text-[60px] font-bold">
          Agile Practices Certification
        </h1>
      </div>
      <div className="flex flex-row flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={saap} alt="" className="px-10 mt-5 sm:mt-0 sm:h-[35vh]" />
          </div>

          <div className="flex flex-row items-center justify-center mt-3">
            {/* <h2 className="text-2xl font-semibold mr-10 flex justify-center items-center text-center">
              {productPrice !== null
                ? `$${productPrice.toFixed(2)}`
                : "Loading..."}
            </h2> */}
            <h1 className="text-lg text-white bg-sky-800 hover:bg-green-300 hover:text-black shadow-md rounded-xl px-10 py-2">
              Coming Soon
            </h1>
            {/* <button
              onClick={() => addProductToCartById("saap")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy Assessment ${productPrice}
            </button> */}
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mx-5 mt-10 sm:mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl sm:mr-20 mt-5 mb-10">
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
            <ul className="ml-5 list-disc flex flex-row flex-wrap md:flex-nowrap">
              <li className="text-xl mx-3">
                $
                {productPrice !== null
                  ? `${productPrice.toFixed(2)}`
                  : "Loading..."}{" "}
                + tax per Attempt
              </li>
              <li className="text-xl mx-3">Passing score: 80%</li>
              <li className="text-xl mx-3">No time limit</li>
              <li className="text-xl mx-3">Multiple Choice</li>
            </ul>
          </div>
          <div className="mt-5">
            <h1 className="text-2xl font-bold">Recommended for:</h1>
            <ul className="text-xl list-disc sm:mr-20 sm:mt-5 pl-5 mx-3">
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
          <div className="flex flex-row sm:mt-10 ">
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
      <SaapOptions />
      <SaCertificationScroll />
    </div>
  );
};
export default SAAP;

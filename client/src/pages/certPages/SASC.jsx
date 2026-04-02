import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import sasc from "../../assets/hex/SASC2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import productsData from "../../data/products.json";
import AssessmentOptions from "./options/SascOptions";

const SASC = () => {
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
    const product = productsData.find((p) => p.id === "sasc");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-4xl text-center sm:text-[60px] font-bold">
          Scrum Master+ Certification
        </h1>
      </div>
      <div className="flex flex-row flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={sasc} alt="" className="px-10 mt-5 sm:mt-0 sm:h-[35vh]" />
          </div>

          <div className="flex flex-row items-center justify-center mt-3">
            {/* <h2 className="text-2xl font-semibold mr-10 flex justify-center items-center text-center">
              {productPrice !== null
                ? `$${productPrice.toFixed(2)}`
                : "Loading..."}
            </h2> */}
            <h1 className="text-lg text-white bg-sky-800 hover:bg-green-300 hover:text-black rounded-xl px-10 py-2 shadow-md">
              Coming Soon
            </h1>
            {/* <button
              onClick={() => addProductToCartById("sasc")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy Assessment ${productPrice}
            </button> */}
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mx-5 mt-10 sm:mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl sm:mr-20 mt-5 mb-10">
            Embark on a journey to Scrum mastery with our comprehensive Scrum
            Master+ Assessment. This program is meticulously crafted, resting on
            the robust pillars of the Scrum Framework, and is further enhanced
            by incorporating industry best practices tailored for both product
            and project roles. It's an opportunity to deepen your expertise,
            benchmark your skills, and elevate your understanding to expert
            levels in guiding Agile teams towards excellence.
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
              <li className="">Aspiring Scrum Masters</li>
              <li className="">
                Newcomers eager to learn about Scrum and its Agile applications
                in project and product environments.
              </li>
              <li className="">
                A solid foundation for earning your first Agile certification,
                perfect for stepping into the world of Scrum.
              </li>
              {/* <li className="">
                Enhances existing PSM or CSM certifications with practical Agile
                applications in real-world project and product settings.
              </li> */}
            </ul>
          </div>
          <div className="flex flex-row sm:mt-10 ">
            {/* <Link //initial link that goes directly to the assessment intro page. 
              to={`/assessment/sasc`}
              state={{ assessmentId: "sasc" }}
              className="text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Take Assessment
            </Link> */}
          </div>
        </div>
      </div>
      {/* Learning Options Section */}
      <AssessmentOptions />
      <SaCertificationScroll />
    </div>
  );
};
export default SASC;

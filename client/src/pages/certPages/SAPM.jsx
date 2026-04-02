import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import sapm from "../../assets/hex/SAPM2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import productsData from "../../data/products.json";
import SapmOptions from "./options/SapmOptions";

const SAPM = () => {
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
    const product = productsData.find((p) => p.id === "sapm");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-4xl text-center sm:text-[60px] font-bold">
          Project Management Certification
        </h1>
      </div>
      <div className="flex flex-row flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={sapm} alt="" className="px-10 mt-5 sm:mt-0 sm:h-[35vh]" />
          </div>

          <div className="flex flex-row items-center justify-center mt-3">
            {/* <h2 className="text-2xl font-semibold mr-10 flex justify-center items-center text-center">
              {productPrice !== null
                ? `$${productPrice.toFixed(2)}`
                : "Loading..."}
            </h2> */}
            <button
              onClick={() => addProductToCartById("sapm")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy Assessment ${productPrice}
            </button>
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mx-5 mt-10 sm:mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl sm:mr-20 mt-5 mb-10">
            Elevating your career in project management is a significant step
            towards professional growth and success. Grounded in the Project
            Management Life-Cycle Methodology, our assessment provides you with
            a comprehensive understanding of the key principles and strategies
            essential for effective project management in the real world. By
            bridging the gap between theoretical knowledge and practical
            application to equip you to tackle the challenges of today's dynamic
            business environment.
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
                Individuals who are looking to enter the field of project
                management.
              </li>
              <li className="">
                Experienced project managers who want to stay up-to-date with
                the latest best practices and methodologies in the field to
                improve their project management skills.
              </li>
              <li className="">
                Organizations can utilize this assessment to train and assess
                their project management teams,
              </li>
              {/* <li className="">
                Enhances existing PSM or CSM certifications with practical Agile
                applications in real-world project and product settings.
              </li> */}
            </ul>
          </div>
        </div>
      </div>
      {/* Learning Options Section */}
      <SapmOptions />
      <SaCertificationScroll />
    </div>
  );
};
export default SAPM;

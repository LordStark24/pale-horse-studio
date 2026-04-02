import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../components/store/CartContext";
import saam from "../../assets/hex/SAAM2.png";
import SaCertificationScroll from "../../components/pageSections/SaCertificationScroll";
import productsData from "../../data/products.json";
import SaamOptions from "./options/SaamOptions";

const SAAM = () => {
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
    const product = productsData.find((p) => p.id === "sasc");
    if (product) {
      setProductPrice(product.price);
    }
  }, []);

  return (
    <div className="">
      <div className="flex justify-center mt-28">
        <h1 className="text-4xl text-center sm:text-[60px] font-bold">
          Agile Mentor Certification
        </h1>
      </div>
      <div className="flex flex-row flex-wrap md:flex-nowrap">
        <div className="flex flex-col items-center justify-center ">
          <div className="flex item">
            <img src={saam} alt="" className="px-10 mt-5 sm:mt-0 sm:h-[35vh]" />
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
              onClick={() => addProductToCartById("saam")}
              className="text-lg text-white bg-green-600 hover:bg-green-300 hover:text-black rounded-xl px-4 py-2"
            >
              Buy Assessment ${productPrice}
            </button> */}
          </div>
        </div>
        <div className="flex flex-1 flex-col text-left mx-5 mt-10 sm:mt-20 mb-20 ">
          <h1 className="text-2xl font-bold">Description:</h1>
          <h3 className="text-xl sm:mr-20 mt-5 mb-10">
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
          <div className="flex flex-row sm:mt-10 ">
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
      <SaamOptions />
      <SaCertificationScroll />
    </div>
  );
};
export default SAAM;

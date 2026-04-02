import { useContext, useState, useEffect } from "react";
import OrderSummary from "./OrderSummary";
import PayPalButton from "./PaypalButton";
import PaymentSummary from "./PaymentSummary";
import Navbar from "../Navbar";
import ShippingForm from "./ShippingForm";
import { CartContext } from "./CartContext";
import axios from "axios";

const Checkout = () => {
  const {
    cartItems,
    subtotal,
    tax,
    total,
    shippingDetails,
    setShippingDetails,
    updateShippingDetails,
  } = useContext(CartContext);

  const [shippingCost, setShippingCost] = useState(0);
  const [finalTotal, setFinalTotal] = useState(total);

  // Fetch shipping cost from the backend
  const fetchShippingCost = async () => {
    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_BASE_URL}/cart/calculateShipping`,
        {
          address: shippingDetails,
          items: cartItems,
        }
      );

      if (response.data && typeof response.data.shippingCost === "number") {
        setShippingCost(response.data.shippingCost);
        setFinalTotal(subtotal + tax + response.data.shippingCost);
      } else {
        console.warn("Invalid shipping cost response:", response.data);
        setShippingCost(0);
      }
    } catch (error) {
      console.error("Error fetching shipping cost:", error);
      setShippingCost(0);
    }
  };

  const handleSaveShippingDetails = async () => {
    try {
      await updateShippingDetails(shippingDetails);
      fetchShippingCost(); // Recalculate after saving
      alert("Shipping details saved successfully!");
    } catch (error) {
      console.error("Error saving shipping details:", error);
    }
  };

  // Recalculate shipping cost when shipping details or cart items change
  useEffect(() => {
    if (shippingDetails?.shippingAddress && cartItems.length > 0) {
      fetchShippingCost();
    }
  }, [shippingDetails, cartItems]);

  return (
    <div className="flex flex-col">
      <Navbar className="bg-sky-950" />
      <div className="bg-slate-100 min-h-screen flex flex-col mt-5 pt-5 px-6 lg:px-20 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Section: Order Summary and Shipping Details */}
          <div className="lg:w-3/4">
            <OrderSummary cartItems={cartItems} />

            {/* Shipping Details Section */}
            <div className="mt-6 bg-white p-6 shadow-lg rounded-md">
              <ShippingForm
                shippingDetails={shippingDetails}
                setShippingDetails={setShippingDetails}
                fetchShippingCost={fetchShippingCost}
                handleSaveShippingDetails={handleSaveShippingDetails}
              />
            </div>
          </div>

          {/* Right Section: Payment Summary */}
          <div className="lg:w-1/4 bg-white mt-20 p-6 shadow-lg rounded-md">
            <PaymentSummary
              subtotal={subtotal}
              tax={tax}
              shipping={shippingCost}
              total={finalTotal}
            />
            <div className="mt-4">
              <PayPalButton
                total={finalTotal}
                shippingAddress={shippingDetails}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

// import { useContext, useState, useEffect } from "react";
// import OrderSummary from "./OrderSummary";
// import PayPalButton from "./PaypalButton";
// import PaymentSummary from "./PaymentSummary";
// import Navbar from "../Navbar";
// import ShippingForm from "./ShippingForm";
// import { CartContext } from "./CartContext";
// import axios from "axios";

// const Checkout = () => {
//   const {
//     cartItems,
//     subtotal,
//     tax,
//     total,
//     shippingDetails,
//     setShippingDetails,
//     updateShippingDetails,
//   } = useContext(CartContext);

//   const [shippingCost, setShippingCost] = useState(0); // State for shipping cost
//   const [finalTotal, setFinalTotal] = useState(total); // State for total including shipping

//   // // Ensure shippingDetails is always an object to prevent crashes
//   // useEffect(() => {
//   //   if (!shippingDetails) {
//   //     setShippingDetails({
//   //       shippingAddress: "",
//   //       shippingCity: "",
//   //       shippingState: "",
//   //       shippingPostalCode: "",
//   //       shippingCountry: "",
//   //       shippingMethod: "Standard",
//   //     });
//   //   }
//   // }, [shippingDetails, setShippingDetails]);

//   // Fetch shipping cost from the backend
//   const fetchShippingCost = async () => {
//     try {
//       const response = await axios.post(
//         `${import.meta.env.VITE_API_BASE_URL}/cart/calculateShipping`,
//         {
//           address: shippingDetails,
//           items: cartItems,
//         }
//       );

//       if (response.data && typeof response.data.shippingCost === "number") {
//         setShippingCost(response.data.shippingCost);
//         setFinalTotal(subtotal + tax + response.data.shippingCost); // Update total
//       } else {
//         console.warn("Invalid shipping cost response:", response.data);
//         alert("Failed to calculate shipping cost. Using default value.");
//         setShippingCost(0); // Default value on error
//       }
//     } catch (error) {
//       console.error("Error fetching shipping cost:", error);
//       alert("Unable to fetch shipping cost. Please try again later.");
//       setShippingCost(0); // Default to 0 on failure
//     }
//   };

//   const handleSaveShippingDetails = async () => {
//     try {
//       await updateShippingDetails(shippingDetails); // Save shipping details to backend
//       alert("Shipping details saved successfully!");
//     } catch (error) {
//       console.error("Error saving shipping details:", error);
//     }
//   };

//   return (
//     <div className="flex flex-col">
//       <Navbar className="bg-sky-950" />
//       <div className="bg-slate-100 min-h-screen flex flex-col mt-5 pt-5 px-6 lg:px-20 w-full">
//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Left Section: Order Summary and Shipping Details */}
//           <div className="lg:w-3/4">
//             <OrderSummary cartItems={cartItems} />

//             {/* Shipping Details Section */}
//             <div className="mt-6 bg-white p-6 shadow-lg rounded-md">
//               <ShippingForm
//                 shippingDetails={shippingDetails}
//                 setShippingDetails={setShippingDetails}
//                 fetchShippingCost={fetchShippingCost}
//                 handleSaveShippingDetails={handleSaveShippingDetails}
//               />
//             </div>
//           </div>

//           {/* Right Section: Payment Summary */}
//           <div className="lg:w-1/4 bg-white mt-20 p-6 shadow-lg rounded-md">
//             <PaymentSummary
//               subtotal={subtotal}
//               tax={tax}
//               shipping={shippingCost}
//               total={finalTotal}
//             />
//             <div className="mt-4">
//               <PayPalButton
//                 total={finalTotal}
//                 shippingAddress={shippingDetails}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Checkout;

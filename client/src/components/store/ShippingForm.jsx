import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../shared/auth-context";
import { CartContext } from "./CartContext";

const ShippingForm = () => {
  const { user } = useContext(AuthContext);
  const { cartItems, setShippingCost } = useContext(CartContext); // Access cart items and setShippingCost from context

  const [shippingDetails, setShippingDetails] = useState({
    shippingAddress: "",
    shippingCity: "",
    shippingStateOrProvince: "",
    shippingZipOrPostalCode: "",
    shippingCountry: "",
    shippingMethod: "Standard",
  });

  const [isEditing, setIsEditing] = useState(false);

  // Fetch existing shipping info
  useEffect(() => {
    const fetchShippingInfo = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_BASE_URL}/cart/shippingInfo`,
          {
            params: { customerId: user?.customerId },
          }
        );
        const fetchedDetails = response.data || {};
        setShippingDetails(fetchedDetails);

        // Calculate shipping cost if details are retrieved
        if (fetchedDetails.shippingAddress) {
          calculateShippingCost();
        }
      } catch (error) {
        console.error("Error fetching shipping details:", error);
      }
    };

    if (user?.customerId) {
      fetchShippingInfo();
    }
  }, [user?.customerId, setShippingDetails]);

  // Calculate shipping cost based on the address and product weight
  const calculateShippingCost = () => {
    const totalWeight = cartItems.reduce(
      (sum, item) => sum + (item.Product?.weight || 1) * (item.quantity || 1),
      0
    );

    const baseCost = 5; // Base cost for shipping
    const weightCost = totalWeight * 1.5; // $1.5 per lb
    const calculatedCost = baseCost + weightCost;

    setShippingCost(calculatedCost); // Update the shipping cost in CartContext
  };

  // Handle changes to shipping details
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    calculateShippingCost(); // Recalculate whenever shipping details change
  };

  // Save shipping details to the backend
  const saveShippingDetails = async () => {
    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_BASE_URL}/cart/shippingInfo`,
        {
          ...shippingDetails,
          customerId: user?.customerId,
        }
      );

      if (response.status === 200) {
        alert("Shipping details saved successfully!");
        setIsEditing(false);
        calculateShippingCost(); // Recalculate after saving
      } else {
        alert("Failed to save shipping details. Please try again.");
      }
    } catch (error) {
      console.error("Error saving shipping details:", error);
      alert("Error saving shipping details. Please try again.");
    }
  };

  return (
    <div className="shipping-form-container bg-white p-6 shadow-lg rounded-md">
      <h1 className="text-2xl font-semibold text-gray-800 mb-4">
        Shipping Information
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveShippingDetails();
        }}
        className="space-y-6"
      >
        {[
          "shippingAddress",
          "shippingCity",
          "shippingStateOrProvince",
          "shippingZipOrPostalCode",
          "shippingCountry",
          "shippingMethod",
        ].map((field) => (
          <div className="flex flex-col" key={field}>
            <label htmlFor={field} className="text-xl font-medium mb-2">
              {field.replace("shipping", "")}
            </label>
            <input
              type="text"
              id={field}
              name={field}
              placeholder={`Enter your ${field
                .replace("shipping", "")
                .toLowerCase()}`}
              value={shippingDetails[field] || ""}
              onChange={handleInputChange}
              className="input pl-3"
              required
            />
          </div>
        ))}

        {isEditing ? (
          <div className="flex gap-4">
            <button
              type="button"
              onClick={saveShippingDetails}
              className="btn btn-secondary mt-4 w-full"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="btn btn-danger mt-4 w-full"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="btn btn-primary mt-4 w-full"
          >
            Edit Shipping Information
          </button>
        )}
      </form>
    </div>
  );
};

export default ShippingForm;

// import React, { useState, useContext, useEffect } from "react";
// import PropTypes from "prop-types";
// import axios from "axios";
// import { AuthContext } from "../shared/auth-context";

// const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// const ShippingForm = ({ fetchShippingCost }) => {
//   const { user } = useContext(AuthContext); // Access customerId from AuthContext
//   const [shippingDetails, setShippingDetails] = useState({
//     shippingAddress: "",
//     shippingCity: "",
//     shippingStateOrProvince: "",
//     shippingZipOrPostalCode: "",
//     shippingCountry: "",
//     shippingMethod: "Standard",
//   });

//   const [isEditing, setIsEditing] = useState(false);

//   // Fetch existing shipping info
//   useEffect(() => {
//     const fetchShippingInfo = async () => {
//       try {
//         const response = await axios.get(`${apiBaseUrl}/cart/shippingInfo`, {
//           params: { customerId: user.customerId },
//         });
//         setShippingDetails(response.data || {});
//       } catch (error) {
//         console.error("Error fetching shipping details:", error);
//       }
//     };

//     if (user?.customerId) {
//       fetchShippingInfo();
//     }
//   }, [user?.customerId]);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setShippingDetails((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const saveShippingDetails = async () => {
//     try {
//       const response = await axios.put(`${apiBaseUrl}/cart/shippingInfo`, {
//         ...shippingDetails,
//         customerId: user.customerId, // Add customerId explicitly
//       });

//       if (response.status === 200) {
//         alert("Shipping details saved successfully!");
//         setIsEditing(false);
//       } else {
//         alert("Failed to save shipping details. Please try again.");
//       }
//     } catch (error) {
//       console.error("Error saving shipping details:", error);
//       alert("Error saving shipping details. Please try again.");
//     }
//   };

//   return (
//     <div className="shipping-form-container bg-white p-6 shadow-lg rounded-md">
//       <h1 className="text-2xl font-semibold text-gray-800 mb-4">
//         Shipping Information
//       </h1>

//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           fetchShippingCost(shippingDetails);
//         }}
//         className="space-y-6"
//       >
//         {[
//           "shippingAddress",
//           "shippingCity",
//           "shippingStateOrProvince",
//           "shippingZipOrPostalCode",
//           "shippingCountry",
//           "shippingMethod",
//         ].map((field) => (
//           <div className="flex flex-col" key={field}>
//             <label htmlFor={field} className="text-xl font-medium mb-2">
//               {field.replace("shipping", "")}
//             </label>
//             <input
//               type="text"
//               id={field}
//               name={field}
//               placeholder={`Enter your ${field
//                 .replace("shipping", "")
//                 .toLowerCase()}`}
//               value={shippingDetails[field] || ""}
//               onChange={handleInputChange}
//               className="input pl-3"
//               required
//             />
//           </div>
//         ))}

//         {isEditing ? (
//           <div className="flex gap-4">
//             <button
//               type="button"
//               onClick={saveShippingDetails}
//               className="btn btn-secondary mt-4 w-full"
//             >
//               Save
//             </button>
//             <button
//               type="button"
//               onClick={() => setIsEditing(false)}
//               className="btn btn-danger mt-4 w-full"
//             >
//               Cancel
//             </button>
//           </div>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="btn btn-primary mt-4 w-full"
//           >
//             Edit Shipping Information
//           </button>
//         )}
//       </form>
//     </div>
//   );
// };

// ShippingForm.propTypes = {
//   fetchShippingCost: PropTypes.func.isRequired,
// };

// export default ShippingForm;

// import React, { useState } from "react";
// import PropTypes from "prop-types";

// const ShippingForm = ({
//   shippingDetails,
//   setShippingDetails,
//   fetchShippingCost,
//   handleSaveShippingDetails,
// }) => {
//   const [isEditing, setIsEditing] = useState(false);

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;

//     // Ensure state is updated correctly
//     console.log(`Updating ${name}: ${value}`); // Debugging log
//     setShippingDetails((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const saveShippingDetails = async () => {
//     try {
//       console.log("Saving shipping details:", shippingDetails); // Debugging log
//       await handleSaveShippingDetails(); // Call save function from parent
//       setIsEditing(false); // Exit editing mode
//     } catch (error) {
//       console.error("Failed to save shipping details:", error);
//       alert("Failed to save shipping details. Please try again.");
//     }
//   };

//   return (
//     <div className="shipping-form-container bg-white p-6 shadow-lg rounded-md">
//       <h1 className="text-2xl font-semibold text-gray-800 mb-4">
//         Shipping Information
//       </h1>

//       <form
//         onSubmit={(e) => {
//           e.preventDefault();
//           fetchShippingCost(); // Call shipping cost calculation
//         }}
//         className="space-y-6"
//       >
//         {/* Address Field */}
//         <div className="flex flex-col mt-5">
//           <label htmlFor="address" className="text-xl font-medium mb-2">
//             Address
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               id="address"
//               name="address"
//               placeholder="Enter your address"
//               value={shippingDetails.address || ""}
//               onChange={handleInputChange}
//               className="input pl-3"
//               required
//             />
//           ) : (
//             <p className="bg-gray-100 p-2 rounded-md">
//               {shippingDetails.address || "Not provided"}
//             </p>
//           )}
//         </div>

//         {/* City Field */}
//         <div className="flex flex-col">
//           <label htmlFor="city" className="text-xl font-medium mb-2">
//             City
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               id="city"
//               name="city"
//               placeholder="Enter your city"
//               value={shippingDetails.city || ""}
//               onChange={handleInputChange}
//               className="input pl-3"
//               required
//             />
//           ) : (
//             <p className="bg-gray-100 p-2 rounded-md">
//               {shippingDetails.city || "Not provided"}
//             </p>
//           )}
//         </div>

//         {/* State and Postal Code Fields */}
//         <div className="flex flex-col sm:flex-row gap-4">
//           <div className="flex-1">
//             <label htmlFor="state" className="text-xl font-medium mb-2">
//               State/Province
//             </label>
//             {isEditing ? (
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 placeholder="Enter your state or province"
//                 value={shippingDetails.state || ""}
//                 onChange={handleInputChange}
//                 className="input pl-3"
//                 required
//               />
//             ) : (
//               <p className="bg-gray-100 p-2 rounded-md">
//                 {shippingDetails.state || "Not provided"}
//               </p>
//             )}
//           </div>

//           <div className="flex-1">
//             <label htmlFor="postalCode" className="text-xl font-medium mb-2">
//               Postal Code
//             </label>
//             {isEditing ? (
//               <input
//                 type="text"
//                 id="postalCode"
//                 name="postalCode"
//                 placeholder="Enter your postal code"
//                 value={shippingDetails.postalCode || ""}
//                 onChange={handleInputChange}
//                 className="input pl-3"
//                 required
//               />
//             ) : (
//               <p className="bg-gray-100 p-2 rounded-md">
//                 {shippingDetails.postalCode || "Not provided"}
//               </p>
//             )}
//           </div>
//         </div>

//         {/* Country Field */}
//         <div className="flex flex-col">
//           <label htmlFor="country" className="text-xl font-medium mb-2">
//             Country
//           </label>
//           {isEditing ? (
//             <input
//               type="text"
//               id="country"
//               name="country"
//               placeholder="Enter your country"
//               value={shippingDetails.country || ""}
//               onChange={handleInputChange}
//               className="input pl-3"
//               required
//             />
//           ) : (
//             <p className="bg-gray-100 p-2 rounded-md">
//               {shippingDetails.country || "Not provided"}
//             </p>
//           )}
//         </div>

//         {/* Shipping Method */}
//         <div className="flex flex-col">
//           <label htmlFor="shippingMethod" className="text-xl font-medium mb-2">
//             Shipping Method
//           </label>
//           {isEditing ? (
//             <select
//               id="shippingMethod"
//               name="shippingMethod"
//               value={shippingDetails.shippingMethod || "Standard"}
//               onChange={handleInputChange}
//               className="input pl-3"
//             >
//               <option value="Standard">Standard</option>
//               <option value="Express">Express</option>
//             </select>
//           ) : (
//             <p className="bg-gray-100 p-2 rounded-md">
//               {shippingDetails.shippingMethod || "Standard"}
//             </p>
//           )}
//         </div>

//         {/* Buttons */}
//         {isEditing ? (
//           <div className="flex gap-4">
//             <button
//               type="button"
//               onClick={saveShippingDetails}
//               className="btn btn-secondary mt-4 w-full"
//             >
//               Save
//             </button>
//             <button
//               type="button"
//               onClick={() => setIsEditing(false)}
//               className="btn btn-danger mt-4 w-full"
//             >
//               Cancel
//             </button>
//           </div>
//         ) : (
//           <button
//             type="button"
//             onClick={() => setIsEditing(true)}
//             className="btn btn-primary mt-4 w-full"
//           >
//             Edit Shipping Information
//           </button>
//         )}
//       </form>
//     </div>
//   );
// };

// ShippingForm.propTypes = {
//   shippingDetails: PropTypes.object.isRequired,
//   setShippingDetails: PropTypes.func.isRequired,
//   fetchShippingCost: PropTypes.func.isRequired,
//   handleSaveShippingDetails: PropTypes.func.isRequired,
// };

// export default ShippingForm;

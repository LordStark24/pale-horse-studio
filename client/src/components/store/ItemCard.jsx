import React, { useContext } from "react";
import defaultImage from "../../assets/logo/LogoHat.png"; // Fallback image
import { CartContext } from "../store/CartContext";

const ItemCard = ({
  item,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemove,
}) => {
  const { apiImageUrl } = useContext(CartContext);

  // Determine the image source
  const imageSrc = item.Product?.image
    ? item.Product.image.startsWith("http")
      ? item.Product.image // Use full URL if provided
      : `${apiImageUrl}${item.Product.image}` // Append base URL for relative paths
    : defaultImage; // Fallback to default image

  // Calculate total price for the item
  const totalItemPrice = (item.Product.price || 0) * (item.quantity || 1);

  return (
    <div className="card bg-white shadow-lg rounded-lg p-4 flex flex-row space-x-4">
      {/* Product Image */}
      <img
        src={imageSrc}
        alt={item.Product?.name || "Product Image"}
        className="w-20 object-cover h-fit"
      />

      {/* Product Details */}
      <div className="flex flex-col justify-between w-full">
        <div className="flex justify-between items-center">
          {/* Product Name */}
          <span className="text-lg font-semibold">
            {item.Product?.name || "Unnamed Product"}
          </span>

          {/* Product Price */}
          <span className="text-lg font-semibold text-right">
            ${totalItemPrice.toFixed(2)}
          </span>
        </div>

        {/* Product Description */}
        {item.Product?.description && (
          <p className="text-sm my-2 text-gray-500">
            {item.Product.description}
          </p>
        )}

        {/* Quantity Controls */}
        <div className="flex items-center mt-1 space-x-2">
          <button
            onClick={() => onDecreaseQuantity(item.id)}
            className="px-2 py-1 text-md font-semibold bg-gray-200 hover:bg-gray-300 rounded"
          >
            -
          </button>
          <span className="px-4">{item.quantity || 0}</span>
          <button
            onClick={() => onIncreaseQuantity(item.id)}
            className="px-2 py-1 text-md font-semibold bg-gray-200 hover:bg-gray-300 rounded"
          >
            +
          </button>
        </div>

        {/* Remove Button */}
        <div className="flex justify-end">
          <button
            onClick={() => onRemove(item.id)}
            className="text-red-500 hover:text-red-700 mt-2"
          >
            Remove Item
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemCard;

// import React from "react";
// import defaultImage from "../../assets/StarkAgile.png"; // Import a default image
// import pmBadge from "../../assets/hex/SAPM1.png";
// import scBadge from "../../assets/hex/SASC1.png";
// import amBadge from "../../assets/hex/SAAM1.png";
// import apBadge from "../../assets/hex/SAAP1.png";

// const courseImage = {
//   "Project Management Mastery": pmBadge,
//   "Scrum Master+": scBadge,
//   "Agile Mentor": amBadge,
//   "Agile Practices": apBadge,
// };

// const ItemCard = ({
//   item,
//   onIncreaseQuantity,
//   onDecreaseQuantity,
//   onRemove,
// }) => {
//   // Use the correct image or a default fallback
//   const imageSrc = courseImage[item.Product.className] || defaultImage;

//   // Calculate total price for the item
//   const totalItemPrice = (item.Product.price || 0) * (item.quantity || 1);

//   return (
//     <div className="card bg-white shadow-lg rounded-lg p-4 flex flex-row space-x-4">
//       {/* Item Image */}
//       <img
//         src={imageSrc}
//         alt={item.Product.name || "Product Image"} // Fallback alt text
//         className="w-20 h-20 object-cover"
//       />

//       {/* Item Details */}
//       <div className="flex flex-col justify-between w-full">
//         <div className="flex justify-between items-center">
//           {/* Item Name or Class */}
//           <span className="text-lg font-semibold">
//             {item.Product.className && item.Product.classNumber
//               ? `${item.Product.className} - ${item.Product.classNumber}`
//               : item.Product.name || "Unnamed Product"}
//           </span>

//           {/* Item Price */}
//           <span className="text-lg font-semibold text-right">
//             ${totalItemPrice.toFixed(2)}
//           </span>
//         </div>

//         {/* Item Description */}
//         {item.Product.description && (
//           <p className="text-sm my-2 text-gray-500">
//             {item.Product.description}
//           </p>
//         )}

//         {/* Quantity Controls */}
//         <div className="flex items-center mt-1 space-x-2">
//           <button
//             onClick={() => onDecreaseQuantity(item.id)}
//             className="px-2 py-1 text-md font-semibold bg-gray-200 hover:bg-gray-300 rounded"
//           >
//             -
//           </button>
//           <span className="px-4">{item.quantity || 0}</span>
//           <button
//             onClick={() => onIncreaseQuantity(item.id)}
//             className="px-2 py-1 text-md font-semibold bg-gray-200 hover:bg-gray-300 rounded"
//           >
//             +
//           </button>
//         </div>

//         {/* Remove Button */}
//         <div className="flex justify-end">
//           <button
//             onClick={() => onRemove(item.id)}
//             className="text-red-500 hover:text-red-700 mt-2"
//           >
//             Remove Item
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ItemCard;

import React, { useContext } from "react";
import { CartContext } from "../../components/store/CartContext";
import ItemCard from "./ItemCard"; // Assuming ItemCard is your component for individual items

const OrderSummary = () => {
  const {
    cartItems,
    subtotal,
    tax,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  return (
    <div className="flex flex-col w-full h-auto">
      {/* Order Summary Header */}
      <div className="flex justify-between sm:mt-20 px-2 py-1 bg-sky-700 rounded-md">
        <h1 className="text-2xl text-white font-semibold">Order Summary</h1>
      </div>

      {/* Cart Items */}
      <div className="mt-4 space-y-4">
        {cartItems.length > 0 ? (
          cartItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onIncreaseQuantity={increaseQuantity}
              onDecreaseQuantity={decreaseQuantity}
              onRemove={removeFromCart}
            />
          ))
        ) : (
          <div className="text-gray-500 text-center mt-10">
            No items in the cart.
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;

// import React, { useContext } from "react";
// import { CartContext } from "../../components/store/CartContext";
// import ItemCard from "./ItemCard"; // Assuming ItemCard is your component for individual items

// const OrderSummary = () => {
//   const {
//     cartItems,
//     isSidebarOpen,
//     toggleSidebar,

//     tax,
//     total,
//     increaseQuantity,
//     decreaseQuantity,
//     removeFromCart,
//   } = useContext(CartContext);

//   // Calculate subtotal
//   const subtotal = cartItems.reduce(
//     (acc, item) => acc + item.price * item.quantity,
//     0
//   );

//   return (
//     <div className="flex flex-col w-full ">
//       <div className="flex justify-between sm:mt-20 px-2 py-1 bg-sky-700 rounded-md">
//         <h1 className="text-2xl text-white font-semibold">Order Summary</h1>
//       </div>
//       {/* Cart Items */}
//       <div className="mt-4 space-y-4">
//         {cartItems.map((item) => (
//           <ItemCard
//             key={item.id}
//             item={item}
//             onIncreaseQuantity={increaseQuantity}
//             onDecreaseQuantity={decreaseQuantity}
//             onRemove={removeFromCart}
//           />
//         ))}
//       </div>
//       {/* Subtotal Card */}
//       <div className="card bg-white shadow-lg rounded-lg p-4 flex flex-row space-x-4 mt-4 justify-between">
//         <span className="font-semibold text-lg">Subtotal</span>
//         <span className="font-semibold text-lg">${subtotal.toFixed(2)}</span>
//       </div>
//     </div>
//   );
// };

// export default OrderSummary;

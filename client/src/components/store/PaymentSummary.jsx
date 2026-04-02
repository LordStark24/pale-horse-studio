import React, { useContext } from "react";
import { CartContext } from "./CartContext"; // Adjust the import path as necessary

const PaymentSummary = () => {
  const { subtotal, tax, shippingCost, total } = useContext(CartContext);

  return (
    <div className="min-w-[300px] mx-auto bg-white shadow-md rounded-lg p-4">
      <div className="flex justify-between border-b-2 pb-2 mb-2">
        <span className="font-semibold">Subtotal:</span>
        <span>${subtotal.toFixed(2)}</span>
      </div>
      <div className="flex justify-between border-b-2 pb-2 mb-2">
        <span className="font-semibold">Tax:</span>
        <span>${tax.toFixed(2)}</span>
      </div>
      <div className="flex justify-between border-b-2 pb-2 mb-2">
        <span className="font-semibold">Shipping:</span>
        <span>${shippingCost.toFixed(2)}</span>
      </div>
      <div className="flex justify-between">
        <span className="font-bold">Total:</span>
        <span className="font-bold">${total.toFixed(2)}</span>
      </div>
    </div>
  );
};

export default PaymentSummary;

// import React, { useContext } from "react";
// import { CartContext } from "./CartContext"; // Adjust the import path as necessary

// const PaymentSummary = () => {
//   const { subtotal, tax, shippingCost, total } = useContext(CartContext);

//   return (
//     <div className="min-w-[300px] mx-auto bg-white shadow-md rounded-lg p-4">
//       <div className="flex justify-between border-b-2 pb-2 mb-2">
//         <span className="font-semibold">Subtotal:</span>
//         <span>${subtotal.toFixed(2)}</span>
//       </div>
//       <div className="flex justify-between border-b-2 pb-2 mb-2">
//         <span className="font-semibold">Tax:</span>
//         <span>${tax.toFixed(2)}</span>
//       </div>
//       <div className="flex justify-between border-b-2 pb-2 mb-2">
//         <span className="font-semibold">Shipping:</span>
//         <span>${shippingCost.toFixed(2)}</span>
//       </div>
//       <div className="flex justify-between">
//         <span className="font-bold">Total:</span>
//         <span className="font-bold">${total.toFixed(2)}</span>
//       </div>
//     </div>
//   );
// };

// export default PaymentSummary;

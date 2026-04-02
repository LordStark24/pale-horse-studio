import { useContext } from "react";
import { CartContext } from "./CartContext";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";
import emptyCart from "../../assets/Cart.png";

const Sidebar = () => {
  const {
    cartItems,
    isSidebarOpen,
    toggleSidebar,
    subtotal,
    tax,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  return (
    <aside
      className={`fixed bg-slate-900 text-white inset-y-0 right-0 max-w-md z-50 shadow-lg transform ${
        isSidebarOpen ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-300 ease-in-out`}
    >
      <div className="relative flex flex-col h-full">
        {/* Close Button */}
        <button
          onClick={toggleSidebar}
          className="absolute top-0 left-0 m-4 bg-transparent text-2xl font-semibold hover:bg-gray-200 p-2 rounded-full"
        >
          &times;
        </button>

        {/* Cart Items */}
        <div className="flex-grow overflow-y-auto p-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                removeFromCart={removeFromCart}
              />
            ))
          ) : (
            <div className="flex flex-col justify-center items-center">
              <img src={emptyCart} alt="empty_cart" className="w-1/2" />
              <h2 className="text-center text-gray-300 mt-4">
                Your Cart is Empty
              </h2>
            </div>
          )}
        </div>

        {/* Subtotal, Tax, and Total */}
        {cartItems.length > 0 && (
          <div className="p-4 border-t border-gray-700">
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Tax (13%):</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold">
              <span>Total:</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        )}

        {/* Checkout Button */}
        {cartItems.length > 0 && (
          <div className="p-4">
            <Link
              to="/checkout"
              className="block bg-green-600 text-white text-center py-2 rounded-lg"
            >
              Proceed to Checkout
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;

// import { useContext } from "react";
// import { CartContext } from "./CartContext";
// import { Link } from "react-router-dom";
// import CartItem from "./CartItem";
// import emptyCart from "../../assets/Cart.png";
// import logo from "../../assets/logo/LogoHat.png";

// const Sidebar = () => {
//   const { cartItems, isSidebarOpen, toggleSidebar } = useContext(CartContext);

//   return (
//     <aside
//       className={`fixed bg-slate-900 text-white inset-y-0 right-0 max-w-md z-50 shadow-lg transform ${
//         isSidebarOpen ? "translate-x-0" : "translate-x-full"
//       } transition-transform duration-300 ease-in-out`}
//     >
//       <div className="relative flex flex-col h-full">
//         <button
//           onClick={toggleSidebar}
//           className="absolute top-0 left-0 m-4 bg-transparent text-2xl font-semibold hover:bg-gray-200 p-2 rounded-full"
//         >
//           &times;
//         </button>
//         <div className="flex-grow overflow-y-auto">
//           <div className="flex flex-col mt-10 justify-center items-center">
//             <img src={logo} alt="logo" className="w-40" />
//             <h2 className="text-2xl text-gray-300 font-semibold mt-3">
//               Your Shopping Cart
//             </h2>
//           </div>
//           <div className="py-4 px-3">
//             {cartItems.length > 0 ? (
//               cartItems.map((item) => <CartItem key={item.id} item={item} />)
//             ) : (
//               <div className="flex flex-col justify-center items-center mt-[20vh] ">
//                 <img src={emptyCart} alt="empty_cart" className="w-1/2" />
//                 <h2 className="text-center text-gray-300">
//                   Your Cart is Empty
//                 </h2>
//               </div>
//             )}
//           </div>
//         </div>
//         <div className="mx-10 mb-4 mt-2">
//           <Link
//             to="/checkout"
//             className="bg-green-600 px-4 py2 text-white rounded-lg w-full text-center block"
//           >
//             Proceed to Checkout
//           </Link>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;

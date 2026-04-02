import { useContext } from "react";
import { CartContext } from "./CartContext";

const CartItem = ({ item }) => {
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useContext(
    CartContext
  );

  return (
    <div className="border-2 mx-10 my-2 px-10 py-4 rounded-lg shadow-md max-h-40 flex flex-col justify-center">
      <h3 className="">
        {item.Product.name} {item.Product.className} -{" "}
        {item.Product.classNumber}
      </h3>
      <div className="flex flex-row justify-between m-2">
        <p className="">Quantity: {item.quantity}</p>
        <p className="">
          Price: <span className="font-semibold">${item.Product.price}</span>
        </p>
      </div>
      <div className="flex flex-row justify-between mx-20">
        <button
          onClick={() => increaseQuantity(item.id)}
          className="text-md hover:bg-sky-900 hover:text-white hover:font-semibold rounded-full py-1 px-2"
        >
          +
        </button>
        <button
          onClick={() => decreaseQuantity(item.id)}
          disabled={item.quantity <= 1}
          className="text-md hover:bg-sky-900 hover:text-white hover:font-semibold rounded-full py-1 px-2"
        >
          -
        </button>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-md hover:bg-sky-900 hover:text-white hover:font-semibold rounded-full py-1 px-2"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;

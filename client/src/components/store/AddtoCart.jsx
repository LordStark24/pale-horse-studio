// AddToCartButton.js
import { useContext } from "react";
import { CartContext } from "./CartContext";

const AddToCart = ({ product }) => {
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return <button onClick={handleAddToCart}>Add to Cart</button>;
};

export default AddToCart;

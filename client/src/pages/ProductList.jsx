import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { CartContext } from "../components/store/CartContext";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
const apiImageUrl = import.meta.env.VITE_API_IMAGE_URL;

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/customer/products`);
        setProducts(response.data.products);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, []);

  const uniqueCategories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) =>
    selectedCategory ? product.category === selectedCategory : true
  );

  return (
    <div className="bg-slate-500 px-10 pb-10 min-h-screen">
      <div className="flex flex-col items-center justify-center mt-5 mb-4">
        <h2 className="text-4xl text-slate-200 font-bold mb-4">Our Products</h2>
        <div className="flex flex-row justify-end w-full mb-4">
          <label
            htmlFor="categoryFilter"
            className="block text-md font-medium text-slate-200 mr-2"
          >
            Filter by category:
          </label>
          <select
            id="categoryFilter"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="mt-1 block w-full max-w-xs pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
          >
            <option value="">All Categories</option>
            {uniqueCategories.map((category, index) => (
              <option key={index} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 justify-items-center">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-6 border border-gray-200 w-80 flex flex-col"
          >
            <img
              src={
                product.image ? `${apiImageUrl}${product.image}` : defaultImage
              }
              alt={product.name}
              className="bg-gradient-to-bl from-[#13517D] to-sky-400 rounded-t-lg mb-4 w-full h-40 object-cover"
            />
            <div className="flex-grow">
              <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
              <p className="text-sm text-gray-600 mb-4">
                {product.description}
              </p>
              <div className="text-sm mb-4">
                <strong>Category:</strong> {product.category}
              </div>
              <div className="text-sm mb-4">
                <strong>Stock:</strong> {product.stock}
              </div>
            </div>
            <div className="flex justify-between items-center mt-auto">
              <span className="text-xl font-bold">${product.price}</span>
              <button
                onClick={() => addToCart({ ...product, quantity: 1 })}
                className="bg-slate-500 hover:bg-sky-900 text-slate-200 font-bold py-1 px-2 rounded-md"
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <div className="text-slate-200">No products found</div>
      )}
    </div>
  );
};

export default ProductList;

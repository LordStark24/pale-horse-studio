import React, { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../components/shared/auth-context";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [subtotal, setSubtotal] = useState(0);
  const [tax, setTax] = useState(0);
  const [shippingCost, setShippingCost] = useState(0); // Allow dynamic updates
  const [total, setTotal] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [orderNumber, setOrderNumber] = useState(null);
  const [apiImageUrl] = useState(import.meta.env.VITE_API_IMAGE_URL);

  const TAX_RATE = 0.13;
  const { user, isLoggedIn } = useContext(AuthContext);
  const userId = user?.customerId;

  // Fetch cart items from the backend
  const fetchCartItems = async () => {
    if (!isLoggedIn || !userId) return;

    try {
      const response = await axios.get(`${apiBaseUrl}/cart/getCart/${userId}`);
      setCartItems(response.data || []);
      console.log("Cart Items:", response.data);
    } catch (error) {
      console.error("Failed to fetch cart items:", error);
    }
  };

  // Calculate totals (subtotal, tax, and total)
  useEffect(() => {
    const newSubtotal = cartItems.reduce(
      (sum, item) => sum + (item.Product?.price || 0) * (item.quantity || 1),
      0
    );
    const newTax = newSubtotal * TAX_RATE;
    const newTotal = newSubtotal + newTax + shippingCost;

    setSubtotal(newSubtotal);
    setTax(newTax);
    setTotal(newTotal);
  }, [cartItems, shippingCost]); // Include shippingCost as a dependency

  // Add an item to the cart
  const addToCart = async (product) => {
    if (!userId) {
      console.warn("Cannot add to cart. UserId is missing.");
      return;
    }

    try {
      // Ensure all required fields are sent to the backend
      const payload = {
        productId: product.id, // Ensure product.id exists
        userId, // Include the user ID explicitly if required by the backend
        quantity: 1, // Default quantity to 1
      };

      console.log("Adding to cart with payload:", payload);

      // Post the product and user information to the backend
      await axios.post(`${apiBaseUrl}/cart/addToCart/${userId}`, payload);

      // Fetch updated cart items
      await fetchCartItems();

      // Open the sidebar
      setIsSidebarOpen(true);

      console.log(`Product ${product.id} added to cart successfully.`);
    } catch (error) {
      console.error("Failed to add item to cart:", error);

      // Alert the user in case of an error
      alert("Could not add the product to the cart. Please try again.");
    }
  };

  // Remove an item from the cart
  const removeFromCart = async (itemId) => {
    if (!userId) return;

    try {
      await axios.delete(`${apiBaseUrl}/cart/${itemId}`);
      fetchCartItems();
    } catch (error) {
      console.error("Failed to remove item from cart:", error);
    }
  };

  // Increase the quantity of an item
  const increaseQuantity = async (itemId) => {
    if (!userId) return;

    try {
      await axios.patch(`${apiBaseUrl}/cart/${itemId}/increase`);
      fetchCartItems();
    } catch (error) {
      console.error("Failed to increase item quantity:", error);
    }
  };

  // Decrease the quantity of an item
  const decreaseQuantity = async (itemId) => {
    if (!userId) return;

    try {
      await axios.patch(`${apiBaseUrl}/cart/${itemId}/decrease`);
      fetchCartItems();
    } catch (error) {
      console.error("Failed to decrease item quantity:", error);
    }
  };

  // Clear the cart
  const clearCart = async () => {
    if (!userId) return;

    try {
      await axios.delete(`${apiBaseUrl}/cart/user/${userId}`);
      setCartItems([]);
    } catch (error) {
      console.error("Failed to clear cart:", error);
    }
  };

  // Toggle the sidebar
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  // Fetch cart items on user login or ID change
  useEffect(() => {
    if (isLoggedIn) {
      fetchCartItems();
    }
  }, [userId, isLoggedIn]);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        subtotal,
        tax,
        shippingCost,
        total,
        setShippingCost, // Provide setShippingCost for dynamic updates
        fetchCartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        isSidebarOpen,
        toggleSidebar,
        orderNumber,
        apiImageUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

// import React, { createContext, useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../../components/shared/auth-context";

// const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// export const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const [cartItems, setCartItems] = useState([]);
//   const [subtotal, setSubtotal] = useState(0);
//   const [tax, setTax] = useState(0);
//   const [shippingCost, setShippingCost] = useState(0);
//   const [total, setTotal] = useState(0);
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
//   const [orderNumber, setOrderNumber] = useState(null);
//   const [apiImageUrl] = useState(import.meta.env.VITE_API_IMAGE_URL); // Base URL for images

//   const TAX_RATE = 0.13;
//   const { user, isLoggedIn } = useContext(AuthContext);
//   const userId = user?.customerId;

//   // Fetch cart items from the backend
//   const fetchCartItems = async () => {
//     if (!isLoggedIn || !userId) return;

//     try {
//       const response = await axios.get(`${apiBaseUrl}/cart/getCart/${userId}`);
//       setCartItems(response.data || []);
//       console.log("Cart Items:", response.data); // Debug: Verify cart items
//     } catch (error) {
//       console.error("Failed to fetch cart items:", error);
//     }
//   };

//   // Calculate totals (subtotal, tax, shipping, and total)
//   useEffect(() => {
//     const newSubtotal = cartItems.reduce(
//       (sum, item) => sum + (item.Product?.price || 0) * (item.quantity || 1),
//       0
//     );
//     const newTax = newSubtotal * TAX_RATE;
//     const newTotal = newSubtotal + newTax + shippingCost;

//     setSubtotal(newSubtotal);
//     setTax(newTax);
//     setTotal(newTotal);
//   }, [cartItems, shippingCost]);

//   // Calculate shipping cost based on shipping details
//   const calculateShippingCost = async (shippingDetails) => {
//     try {
//       const response = await axios.post(
//         `${apiBaseUrl}/cart/calculateShipping`,
//         { shippingDetails }
//       );
//       const cost = response.data.shippingCost || 0;
//       setShippingCost(cost);
//       return cost;
//     } catch (error) {
//       console.error("Error calculating shipping cost:", error);
//       setShippingCost(0);
//       return 0;
//     }
//   };

//   // Add an item to the cart
//   const addToCart = async (product) => {
//     if (!userId) return;

//     try {
//       await axios.post(`${apiBaseUrl}/cart/addToCart/${userId}`, {
//         productId: product.id,
//         quantity: 1,
//       });
//       fetchCartItems();
//       setIsSidebarOpen(true);
//     } catch (error) {
//       console.error("Failed to add item to cart:", error);
//     }
//   };

//   // Remove an item from the cart
//   const removeFromCart = async (itemId) => {
//     if (!userId) return;

//     try {
//       await axios.delete(`${apiBaseUrl}/cart/${itemId}`);
//       fetchCartItems();
//     } catch (error) {
//       console.error("Failed to remove item from cart:", error);
//     }
//   };

//   // Increase the quantity of an item
//   const increaseQuantity = async (itemId) => {
//     if (!userId) return;

//     try {
//       await axios.patch(`${apiBaseUrl}/cart/${itemId}/increase`);
//       fetchCartItems();
//     } catch (error) {
//       console.error("Failed to increase item quantity:", error);
//     }
//   };

//   // Decrease the quantity of an item
//   const decreaseQuantity = async (itemId) => {
//     if (!userId) return;

//     try {
//       await axios.patch(`${apiBaseUrl}/cart/${itemId}/decrease`);
//       fetchCartItems();
//     } catch (error) {
//       console.error("Failed to decrease item quantity:", error);
//     }
//   };

//   // Clear the cart
//   const clearCart = async () => {
//     if (!userId) return;

//     try {
//       await axios.delete(`${apiBaseUrl}/cart/user/${userId}`);
//       setCartItems([]);
//     } catch (error) {
//       console.error("Failed to clear cart:", error);
//     }
//   };

//   // Toggle the sidebar
//   const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

//   // Fetch cart items on user login or ID change
//   useEffect(() => {
//     if (isLoggedIn) {
//       fetchCartItems();
//     }
//   }, [userId, isLoggedIn]);

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems,
//         subtotal,
//         tax,
//         shippingCost,
//         total,
//         fetchCartItems,
//         calculateShippingCost,
//         addToCart,
//         removeFromCart,
//         increaseQuantity,
//         decreaseQuantity,
//         clearCart,
//         isSidebarOpen,
//         toggleSidebar,
//         orderNumber,
//         apiImageUrl,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export default CartProvider;

// // import React, { createContext, useState, useEffect, useContext } from "react";
// // import { AuthContext } from "../../components/shared/auth-context";
// // import axios from "axios";

// // const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// // export const CartContext = createContext();

// // export const CartProvider = ({ children }) => {
// //   const [cartItems, setCartItems] = useState([]);
// //   const [isSidebarOpen, setIsSidebarOpen] = useState(false);
// //   const [orderNumber, setOrderNumber] = useState(null);
// //   const [subtotal, setSubtotal] = useState(0);
// //   const [tax, setTax] = useState(0);
// //   const [total, setTotal] = useState(0);

// //   const TAX_RATE = 0.13; // Tax rate is set to 13%
// //   const { user, isLoggedIn } = useContext(AuthContext);
// //   const apiImageUrl = import.meta.env.VITE_API_IMAGE_URL;
// //   const userId = user?.customerId;
// //   const [shippingDetails, setShippingDetails] = useState({
// //     address: "",
// //     city: "",
// //     postalCode: "",
// //     country: "",
// //   });

// //   // Fetch cart items from the backend
// //   const fetchCartItems = async () => {
// //     if (!isLoggedIn || !userId) {
// //       console.warn(
// //         "User is not logged in or userId is missing. Skipping fetch."
// //       );
// //       return;
// //     }
// //     try {
// //       const response = await axios.get(`${apiBaseUrl}/cart/getCart/${userId}`);
// //       setCartItems(response.data || []);
// //       console.log("Fetched cart items:", response.data);
// //     } catch (error) {
// //       console.error("Failed to fetch cart items:", error);
// //     }
// //   };

// //   // Fetch shipping details from the backend
// //   const fetchShippingDetails = async () => {
// //     if (!isLoggedIn || !userId) {
// //       console.warn(
// //         "User is not logged in or userId is missing. Skipping fetch."
// //       );
// //       return;
// //     }
// //     try {
// //       const response = await axios.get(`${apiBaseUrl}/customer/shippingInfo`);
// //       setShippingDetails(response.data || null);
// //       console.log("Fetched shipping details:", response.data);
// //     } catch (error) {
// //       console.error("Failed to fetch shipping details:", error);
// //     }
// //   };

// //   // Update shipping details in the backend
// //   const updateShippingDetails = async (updatedDetails) => {
// //     if (!isLoggedIn || !userId) {
// //       console.warn("Cannot update shipping details. User is not logged in.");
// //       return;
// //     }
// //     try {
// //       await axios.put(`${apiBaseUrl}/customer/shippingInfo`, updatedDetails);
// //       setShippingDetails(updatedDetails); // Update locally after successful API call
// //       console.log("Shipping details updated successfully.");
// //     } catch (error) {
// //       console.error("Failed to update shipping details:", error);
// //     }
// //   };

// //   // Fetch cart items and shipping details on component mount or when dependencies change
// //   useEffect(() => {
// //     fetchCartItems();
// //     fetchShippingDetails();
// //   }, [userId, isLoggedIn]);

// //   // Recalculate subtotal, tax, and total whenever cartItems changes
// //   useEffect(() => {
// //     if (!Array.isArray(cartItems)) {
// //       console.error("cartItems is not an array:", cartItems);
// //       return;
// //     }

// //     const newSubtotal = cartItems.reduce((sum, item) => {
// //       const price = item.Product?.price || 0; // Access price from Product object
// //       const quantity = item.quantity || 1; // Default quantity to 1
// //       return sum + price * quantity;
// //     }, 0);

// //     const newTax = newSubtotal * TAX_RATE;
// //     const newTotal = newSubtotal + newTax;

// //     console.log("Recalculated values:", { newSubtotal, newTax, newTotal });

// //     setSubtotal(newSubtotal);
// //     setTax(newTax);
// //     setTotal(newTotal);
// //   }, [cartItems]);

// //   // Add an item to the cart
// //   const addToCart = async (product) => {
// //     if (!userId) {
// //       console.warn("Cannot add to cart. UserId is missing.");
// //       return;
// //     }

// //     try {
// //       await axios.post(`${apiBaseUrl}/cart/addToCart/${userId}`, {
// //         userId,
// //         productId: product.id,
// //         quantity: 1,
// //       });

// //       await fetchCartItems();
// //       setIsSidebarOpen(true);
// //     } catch (error) {
// //       console.error("Failed to add item to cart:", error);
// //       alert("Could not add the product to the cart. Please try again.");
// //     }
// //   };

// //   // Remove an item from the cart
// //   const removeFromCart = async (itemId) => {
// //     if (!userId) {
// //       console.warn("Cannot remove from cart. UserId is missing.");
// //       return;
// //     }
// //     try {
// //       await axios.delete(`${apiBaseUrl}/cart/${itemId}`);
// //       await fetchCartItems();
// //     } catch (error) {
// //       console.error("Failed to remove item from cart:", error);
// //     }
// //   };

// //   // Increase the quantity of an item
// //   const increaseQuantity = async (itemId) => {
// //     if (!userId) {
// //       console.warn("Cannot increase quantity. UserId is missing.");
// //       return;
// //     }
// //     try {
// //       await axios.patch(`${apiBaseUrl}/cart/${itemId}/increase`, {
// //         action: "increase",
// //       });
// //       await fetchCartItems();
// //     } catch (error) {
// //       console.error("Failed to increase item quantity:", error);
// //     }
// //   };

// //   // Decrease the quantity of an item
// //   const decreaseQuantity = async (itemId) => {
// //     if (!userId) {
// //       console.warn("Cannot decrease quantity. UserId is missing.");
// //       return;
// //     }
// //     try {
// //       await axios.patch(`${apiBaseUrl}/cart/${itemId}/decrease`, {
// //         action: "decrease",
// //       });
// //       await fetchCartItems();
// //     } catch (error) {
// //       console.error("Failed to decrease item quantity:", error);
// //       alert("Could not decrease item quantity. Please try again.");
// //     }
// //   };

// //   // Clear the cart
// //   const clearCart = async () => {
// //     if (!userId) {
// //       console.warn("Cannot clear cart. UserId is missing.");
// //       return;
// //     }
// //     try {
// //       await axios.delete(`${apiBaseUrl}/cart/user/${userId}`);
// //       setCartItems([]);
// //       setOrderNumber(null);
// //     } catch (error) {
// //       console.error("Failed to clear cart:", error);
// //     }
// //   };

// //   // Toggle the sidebar
// //   const toggleSidebar = () => {
// //     setIsSidebarOpen(!isSidebarOpen);
// //   };

// //   return (
// //     <CartContext.Provider
// //       value={{
// //         cartItems,
// //         subtotal,
// //         tax,
// //         total,
// //         addToCart,
// //         removeFromCart,
// //         increaseQuantity,
// //         decreaseQuantity,
// //         clearCart,
// //         fetchCartItems,
// //         fetchShippingDetails,
// //         updateShippingDetails,
// //         shippingDetails,
// //         isSidebarOpen,
// //         toggleSidebar,
// //         orderNumber,
// //         apiImageUrl,
// //       }}
// //     >
// //       {children}
// //     </CartContext.Provider>
// //   );
// // };

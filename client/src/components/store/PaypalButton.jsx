import React, { useEffect, useRef, useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";
import { AuthContext } from "../shared/auth-context";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const PaypalButton = () => {
  const navigate = useNavigate();
  const {
    subtotal,
    tax,
    shippingCost,
    total,
    cartItems,
    clearCart,
  } = useContext(CartContext);
  const { token, user } = useContext(AuthContext); // Ensure user has an `id` field
  const paypalRef = useRef(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (shippingCost <= 0) return; // Prevent rendering PayPal buttons if shipping is invalid

    if (!window.paypal) {
      setErrorMessage("PayPal SDK failed to load. Please refresh the page.");
      return;
    }

    const paypalButtons = window.paypal.Buttons({
      createOrder: () => {
        const payload = {
          subtotal,
          tax,
          shipping: shippingCost, // Include shipping cost
          total,
          items: cartItems.map((item) => ({
            id: item.id,
            productId: item.Product?.id || "unknown",
            name: item.Product?.name || "Unnamed Product",
            price: item.Product?.price || 0,
            quantity: item.quantity || 1,
          })),
        };

        console.log("Payload for PayPal Order:", payload);

        return axios
          .post(`${apiBaseUrl}/api/paypal/order/create`, payload, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => response.data.id)
          .catch((error) => {
            console.error("Create order error:", error);
            setErrorMessage("Failed to create order. Please try again.");
            throw error;
          });
      },
      onApprove: async (data) => {
        const payload = {
          purchaseSummary: {
            userId: user?.id || user?.customerId, // Ensure this exists
            subtotal,
            tax,
            shipping: shippingCost, // Include shipping cost
            total,
          },
          purchaseItems: cartItems.map((item) => ({
            id: item.id,
            productId: item.Product?.id || "unknown",
            name: item.Product?.name || "Unnamed Product",
            price: item.Product?.price || 0,
            quantity: item.quantity || 1,
          })),
        };

        console.log("Payload for PayPal Capture:", payload);

        try {
          const response = await axios.post(
            `${apiBaseUrl}/api/paypal/order/${data.orderID}/capture`,
            payload,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          navigate("/confirmation", { state: response.data });
          clearCart();
        } catch (error) {
          console.error("Capture error:", error);
          setErrorMessage(
            error.response?.data?.error ||
              "Failed to capture order. Please try again."
          );
        }
      },
      onError: (err) => {
        console.error("PayPal SDK error:", err);
        setErrorMessage(
          "An error occurred during payment processing. Please try again."
        );
      },
      onCancel: () => {
        console.warn("PayPal payment cancelled by the user.");
      },
    });

    try {
      paypalButtons.render(paypalRef.current);
    } catch (error) {
      console.error("PayPal button render error:", error);
      setErrorMessage("An error occurred while rendering the PayPal button.");
    }

    return () => {
      paypalButtons.close();
    };
  }, [
    subtotal,
    tax,
    shippingCost,
    total,
    cartItems,
    token,
    user,
    clearCart,
    navigate,
  ]);

  useEffect(() => {
    if (errorMessage) {
      alert(errorMessage); // Replace with a toast or modal in production
      setErrorMessage("");
    }
  }, [errorMessage]);

  return (
    <div>
      {shippingCost > 0 ? (
        <div ref={paypalRef} id="paypal-button-container" />
      ) : (
        <p className="text-red-500 font-semibold">
          Please update your shipping information to proceed with payment.
        </p>
      )}
    </div>
  );
};

export default PaypalButton;

// import React, { useEffect, useRef, useContext, useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { CartContext } from "./CartContext";
// import { AuthContext } from "../shared/auth-context";

// const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

// const PaypalButton = () => {
//   const navigate = useNavigate();
//   const { subtotal, tax, total, cartItems, clearCart } = useContext(
//     CartContext
//   );
//   const { token, user } = useContext(AuthContext); // Ensure user has an `id` field
//   const paypalRef = useRef(null);
//   const [errorMessage, setErrorMessage] = useState("");

//   useEffect(() => {
//     if (!window.paypal) {
//       setErrorMessage("PayPal SDK failed to load. Please refresh the page.");
//       return;
//     }

//     const paypalButtons = window.paypal.Buttons({
//       createOrder: () => {
//         const payload = {
//           subtotal,
//           tax,
//           total,
//           items: cartItems.map((item) => ({
//             id: item.id,
//             productId: item.Product?.id || "unknown",
//             name: item.Product?.name || "Unnamed Product",
//             price: item.Product?.price || 0,
//             quantity: item.quantity || 1,
//           })),
//         };

//         console.log("Payload for PayPal Order:", payload);

//         return axios
//           .post(`${apiBaseUrl}/api/paypal/order/create`, payload, {
//             headers: { Authorization: `Bearer ${token}` },
//           })
//           .then((response) => response.data.id)
//           .catch((error) => {
//             console.error("Create order error:", error);
//             setErrorMessage("Failed to create order. Please try again.");
//             throw error;
//           });
//       },
//       onApprove: async (data) => {
//         const payload = {
//           purchaseSummary: {
//             userId: user?.id || user?.customerId, // Ensure this exists
//             subtotal,
//             tax,
//             total,
//           },
//           purchaseItems: cartItems.map((item) => ({
//             id: item.id,
//             productId: item.Product?.id || "unknown",
//             name: item.Product?.name || "Unnamed Product",
//             price: item.Product?.price || 0,
//             quantity: item.quantity || 1,
//           })),
//         };

//         console.log("Payload for PayPal Capture:", payload);

//         try {
//           const response = await axios.post(
//             `${apiBaseUrl}/api/paypal/order/${data.orderID}/capture`,
//             payload,
//             { headers: { Authorization: `Bearer ${token}` } }
//           );
//           navigate("/confirmation", { state: response.data });
//           clearCart();
//         } catch (error) {
//           console.error("Capture error:", error);
//           setErrorMessage(
//             error.response?.data?.error ||
//               "Failed to capture order. Please try again."
//           );
//         }
//       },
//       onError: (err) => {
//         console.error("PayPal SDK error:", err);
//         setErrorMessage(
//           "An error occurred during payment processing. Please try again."
//         );
//       },
//       onCancel: () => {
//         console.warn("PayPal payment cancelled by the user.");
//       },
//     });

//     try {
//       paypalButtons.render(paypalRef.current);
//     } catch (error) {
//       console.error("PayPal button render error:", error);
//       setErrorMessage("An error occurred while rendering the PayPal button.");
//     }

//     return () => {
//       paypalButtons.close();
//     };
//   }, [subtotal, tax, total, cartItems, token, user, clearCart, navigate]);

//   useEffect(() => {
//     if (errorMessage) {
//       alert(errorMessage); // Replace with a toast or modal in production
//       setErrorMessage("");
//     }
//   }, [errorMessage]);

//   return <div ref={paypalRef} id="paypal-button-container" />;
// };

// export default PaypalButton;

import React, { useState, useEffect, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../components/shared/auth-context";
import defaultImage from "../../assets/logo/LogoHat.png";

const UserPurchases = () => {
  const [purchases, setPurchases] = useState(null);
  const { user, token } = useContext(AuthContext);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const apiImageUrl = import.meta.env.VITE_API_IMAGE_URL;

  // Fetch purchases for the logged-in user
  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        if (user?.customerId) {
          const response = await axios.get(
            `${apiBaseUrl}/customer/orders/${user.customerId}`,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
          setPurchases(response.data);
        }
      } catch (error) {
        console.error("Error fetching user purchases:", error);
      }
    };

    fetchPurchases();
  }, [user, token]);

  // Function to render individual purchase cards
  const renderPurchaseCards = () => {
    return purchases.Orders.map((order) => (
      <div
        key={order.id}
        className="card flex flex-col items-center bg-white shadow-md rounded-lg p-4 m-5"
      >
        <h3 className="text-lg font-bold">Order #: {order.id}</h3>
        <h4 className="text-md font-semibold text-gray-600 mb-2 flex flex-wrap">
          ID #: {order.paypalOrderId}
        </h4>
        <p>
          Order Date: {new Date(order.purchaseDate).toLocaleDateString("en-US")}
        </p>
        <p className="font-semibold">
          Total: ${parseFloat(order.total).toFixed(2)}
        </p>
        <div className="mt-4">
          <h4 className="font-bold">Items:</h4>
          <ul className=" pl-3">
            {order.OrderItems.map((item) => (
              <li key={item.id}>
                <div className="flex items-center">
                  <img
                    src={
                      item.Product?.image
                        ? `${apiImageUrl}${item.Product.image}`
                        : defaultImage
                    }
                    alt={item.Product?.name || "Product"}
                    className="h-12 w-12 mr-4 rounded"
                  />
                  <span>
                    {item.Product?.name || "Unknown Product"} - {item.quantity}{" "}
                    x ${parseFloat(item.price).toFixed(2)}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    ));
  };

  return (
    <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
      <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 pb-20 sm:pb-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
        <div className="bg-white rounded-md sm:w-[40rem] px-2 text-center shadow-md">
          <h1 className="text-3xl font-semibold text-center">Your Purchases</h1>
        </div>
        <div className="flex flex-wrap justify-center mt-10 sm:mt-5">
          {purchases && purchases.Orders?.length > 0 ? (
            renderPurchaseCards()
          ) : (
            <div className="bg-white py-4 px-20 mt-20 rounded-lg">
              <h1 className="text-lg font-semibold text-center">
                You don't have any purchases yet.
              </h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserPurchases;

// import React, { useState, useEffect, useContext } from "react";
// import axios from "axios";
// import { AuthContext } from "../../components/shared/auth-context";
// import defaultImage from "../../assets/logo/LogoHat.png";

// const UserPurchases = () => {
//   const [purchases, setPurchases] = useState(null);
//   const { user, token } = useContext(AuthContext); // Access the `user` and `token` from AuthContext

//   console.log("Auth Context - User:", user);
//   console.log("Auth Context - Token:", token);

//   const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
//   const apiImageUrl = import.meta.env.VITE_API_IMAGE_URL; // Use the same image base URL from ProductList

//   // Fetch purchases for the logged-in user
//   useEffect(() => {
//     const fetchPurchases = async () => {
//       try {
//         if (user?.customerId) {
//           console.log(
//             "Sending request to:",
//             `${apiBaseUrl}/customer/orders/${user.customerId}`
//           );
//           console.log("With headers:", {
//             Authorization: `Bearer ${token}`,
//           });

//           const response = await axios.get(
//             `${apiBaseUrl}/customer/orders/${user.customerId}`,
//             {
//               headers: {
//                 Authorization: `Bearer ${token}`,
//               },
//             }
//           );
//           setPurchases(response.data);
//           console.log("User Purchases Data:", response.data);
//         }
//       } catch (error) {
//         console.error("Error fetching user purchases:", error);
//       }
//     };

//     fetchPurchases();
//   }, [user, token]);

//   // Function to render individual purchase cards
//   const renderPurchaseCards = () => {
//     return purchases.Orders.map((order) => (
//       <div
//         key={order.id}
//         className="card flex flex-col items-center bg-white shadow-md rounded-lg p-4 m-5"
//       >
//         <h3 className="text-lg font-bold">Order ID: {order.id}</h3>
//         <p>
//           Order Date: {new Date(order.purchaseDate).toLocaleDateString("en-US")}
//         </p>
//         <p className="font-semibold">
//           Total: ${parseFloat(order.total).toFixed(2)}
//         </p>
//         <div className="mt-4">
//           <h4 className="font-bold">Items:</h4>
//           <ul className="list-disc pl-6">
//             {order.OrderItems.map((item) => (
//               <li key={item.id}>
//                 <div className="flex items-center">
//                   <img
//                     src={
//                       item.Product?.image
//                         ? `${apiImageUrl}${item.Product.image}`
//                         : defaultImage
//                     }
//                     alt={item.Product?.name || "Product"}
//                     className="h-12 w-12 mr-4 rounded"
//                   />
//                   <span>
//                     {item.Product?.name || "Unknown Product"} - {item.quantity}{" "}
//                     x ${parseFloat(item.price).toFixed(2)}
//                   </span>
//                 </div>
//               </li>
//             ))}
//           </ul>
//         </div>
//       </div>
//     ));
//   };

//   return (
//     <div className="flex flex-col my-10 min-h-[50vh] overflow-hidden">
//       <div className="bg-gradient-to-tr from-slate-900 to-slate-500 rounded-xl m-5 p-5 pb-20 sm:pb-5 shadow-2xl min-h-[50vh] flex flex-col items-center">
//         <div className="bg-white rounded-md sm:w-[40rem] px-2 text-center shadow-md">
//           <h1 className="text-3xl font-semibold text-center">Your Purchases</h1>
//         </div>
//         <div className="flex flex-wrap justify-center mt-10 sm:mt-5">
//           {purchases && purchases.Orders?.length > 0 ? (
//             renderPurchaseCards()
//           ) : (
//             <div className="bg-white py-4 px-20 mt-20 rounded-lg">
//               <h1 className="text-lg font-semibold text-center">
//                 You don't have any purchases yet.
//               </h1>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserPurchases;

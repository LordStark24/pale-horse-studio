import React, { useState } from "react";
import axios from "axios";

const CustomerPurchases = () => {
  const [customerId, setCustomerId] = useState("");
  const [customerData, setCustomerData] = useState(null);
  const [error, setError] = useState("");

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

  const fetchCustomerData = async () => {
    if (!customerId) {
      setError("Please enter a valid customer ID.");
      return;
    }

    try {
      setError("");
      const response = await axios.get(
        `${apiBaseUrl}/admin/orders/${customerId}`
      );
      setCustomerData(response.data);
      console.log("Customer Data Response:", response.data);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Error fetching customer data. Please try again."
      );
      setCustomerData(null);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Customer Purchases</h1>

      <div className="mb-4">
        <label htmlFor="customerId" className="block text-lg font-medium mb-2">
          Enter Customer ID:
        </label>
        <input
          type="text"
          id="customerId"
          value={customerId}
          onChange={(e) => setCustomerId(e.target.value)}
          placeholder="Enter Customer ID"
          className="border rounded-md px-4 py-2 w-full"
        />
      </div>

      <button
        onClick={fetchCustomerData}
        className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-700"
      >
        Fetch Purchases
      </button>

      {error && <p className="text-red-500 mt-4">{error}</p>}

      {customerData ? (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">
            Customer Details for ID: {customerId}
          </h2>
          <p className="mb-4">
            <span className="font-bold">Name:</span> {customerData.firstName}{" "}
            {customerData.lastName}
          </p>
          <p className="mb-4">
            <span className="font-bold">Email:</span> {customerData.email}
          </p>

          {customerData.Orders?.length > 0 ? (
            <div className="space-y-4">
              {customerData.Orders.map((order) => (
                <div
                  key={order.id}
                  className="border p-4 rounded-md shadow-md bg-gray-100"
                >
                  <h3 className="text-lg font-bold">Order ID: {order.id}</h3>
                  <p>
                    <span className="font-bold">Order Date:</span>{" "}
                    {order.purchaseDate
                      ? new Date(order.purchaseDate).toLocaleDateString()
                      : "Unknown Date"}
                  </p>
                  <p>
                    <span className="font-bold">Subtotal:</span> $
                    {parseFloat(order.subtotal || 0).toFixed(2)}
                  </p>
                  <p>
                    <span className="font-bold">Tax:</span> $
                    {parseFloat(order.tax || 0).toFixed(2)}
                  </p>
                  <p>
                    <span className="font-bold">Total:</span> $
                    {parseFloat(order.total || 0).toFixed(2)}
                  </p>
                  <div className="mt-4">
                    <h4 className="font-bold">Items:</h4>
                    <ul className="list-disc pl-6">
                      {order.OrderItems?.map((item) => (
                        <li key={item.id}>
                          {item.Product?.name || "Unknown Product"} -{" "}
                          {item.quantity} x $
                          {parseFloat(item.price || 0).toFixed(2)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 mt-4">
              No orders found for this customer.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
};

export default CustomerPurchases;

// import React, { useState } from "react";
// import axios from "axios";

// const CustomerPurchases = () => {
//   const [customerId, setCustomerId] = useState("");
//   const [customerData, setCustomerData] = useState(null);
//   const [error, setError] = useState("");

//   const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

//   const fetchCustomerData = async () => {
//     if (!customerId) {
//       setError("Please enter a valid customer ID.");
//       return;
//     }

//     try {
//       setError("");
//       const response = await axios.get(
//         `${apiBaseUrl}/admin/orders/${customerId}`
//       );
//       setCustomerData(response.data);
//       console.log("Customer Data Response:", response.data);
//     } catch (err) {
//       setError(
//         err.response?.data?.message ||
//           "Error fetching customer data. Please try again."
//       );
//       setCustomerData(null);
//     }
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h1 className="text-2xl font-bold mb-4">Customer Purchases</h1>

//       <div className="mb-4">
//         <label htmlFor="customerId" className="block text-lg font-medium mb-2">
//           Enter Customer ID:
//         </label>
//         <input
//           type="text"
//           id="customerId"
//           value={customerId}
//           onChange={(e) => setCustomerId(e.target.value)}
//           placeholder="Enter Customer ID"
//           className="border rounded-md px-4 py-2 w-full"
//         />
//       </div>

//       <button
//         onClick={fetchCustomerData}
//         className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-700"
//       >
//         Fetch Purchases
//       </button>

//       {error && <p className="text-red-500 mt-4">{error}</p>}

//       {customerData ? (
//         <div className="mt-8">
//           <h2 className="text-xl font-bold mb-4">
//             Customer Details for ID: {customerId}
//           </h2>
//           <p className="mb-4">
//             <span className="font-bold">Name:</span> {customerData.firstName}{" "}
//             {customerData.lastName}
//           </p>
//           <p className="mb-4">
//             <span className="font-bold">Email:</span> {customerData.email}
//           </p>

//           {customerData.Orders?.length > 0 ? (
//             <div className="space-y-4">
//               {customerData.Orders.map((order) => (
//                 <div
//                   key={order.id}
//                   className="border p-4 rounded-md shadow-md bg-gray-100"
//                 >
//                   <h3 className="text-lg font-bold">Order ID: {order.id}</h3>
//                   <p>
//                     <span className="font-bold">Order Date:</span>{" "}
//                     {order.purchaseDate
//                       ? new Date(order.purchaseDate).toLocaleDateString()
//                       : "Unknown Date"}
//                   </p>
//                   <p>
//                     <span className="font-bold">Total:</span> $
//                     {typeof order.total === "number"
//                       ? order.total.toFixed(2)
//                       : "0.00"}
//                   </p>
//                   <div className="mt-4">
//                     <h4 className="font-bold">Items:</h4>
//                     <ul className="list-disc pl-6">
//                       {order.OrderItems?.map((item) => (
//                         <li key={item.id}>
//                           {item.Product?.name || "Unknown Product"} -{" "}
//                           {item.quantity} x $
//                           {typeof item.price === "number"
//                             ? item.price.toFixed(2)
//                             : "0.00"}
//                         </li>
//                       ))}
//                     </ul>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           ) : (
//             <p className="text-gray-500 mt-4">
//               No orders found for this customer.
//             </p>
//           )}
//         </div>
//       ) : null}
//     </div>
//   );
// };

// export default CustomerPurchases;

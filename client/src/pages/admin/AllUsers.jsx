import React, { useState, useEffect } from "react";
import axios from "axios";
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

const AllUsers = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/admin/allUsers`);
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  const deleteUser = async (userId, firstName, lastName) => {
    // Confirmation prompt with user's firstName and lastName
    const isConfirmed = window.confirm(
      `Are you sure you want to delete user: ${firstName} ${lastName}?`
    );
    if (!isConfirmed) {
      // If the user clicks "Cancel", exit the function
      return;
    }

    try {
      // Proceed with deletion if the user confirms
      await axios.delete(`${apiBaseUrl}/admin/user/${userId}`);
      setUsers(users.filter((user) => user.id !== userId)); // Update UI by filtering out the deleted user
      alert("User deleted successfully."); // Optionally, notify the user of successful deletion
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user."); // Optionally, notify the user of the failure
    }
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 mt-40">Users List</h2>
      <table className="min-w-full leading-normal">
        <thead>
          <tr>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              ID
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              First Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Last Name
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Role
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Email
            </th>
            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {user.id}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {user.firstName}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {user.lastName}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {user.role}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                {user.email}
              </td>
              <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                <button
                  className="bg-red-700 rounded-md px-2 text-white font-semibold hover:bg-red-500 hover:text-black"
                  onClick={() =>
                    deleteUser(user.id, user.firstName, user.lastName)
                  }
                >
                  Delete User
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {users.length === 0 && <div>No users found</div>}
    </div>
  );
};

export default AllUsers;

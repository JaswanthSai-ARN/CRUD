import React from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export default function UserList({ users, setEditingUser, fetchUsers }) {
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure to delete this user?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchUsers();
      } catch (err) {
        console.error("Failed to delete user", err);
      }
    }
  };

  return (
    <div>
      <h2>All Users</h2>
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table
          border="1"
          width="100%"
          cellPadding="10"
          style={{ borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th style={{ width: 150 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(({ id, name, email }) => (
              <tr key={id}>
                <td>{name}</td>
                <td>{email}</td>
                <td>
                  <button onClick={() => setEditingUser({ id, name, email })}>
                    Edit
                  </button>{" "}
                  <button onClick={() => handleDelete(id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

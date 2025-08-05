import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export default function UserForm({ editingUser, setEditingUser, fetchUsers }) {
  const [user, setUser] = useState({ name: "", email: "" });

  useEffect(() => {
    if (editingUser) setUser(editingUser);
    else setUser({ name: "", email: "" });
  }, [editingUser]);

  const handleChange = (e) =>
    setUser({ ...user, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingUser) {
        await axios.put(`${API_URL}/${editingUser.id}`, user);
      } else {
        await axios.post(API_URL, user);
      }
      setUser({ name: "", email: "" });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      console.error("Failed to save user", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
      <input
        name="name"
        value={user.name}
        onChange={handleChange}
        placeholder="Name"
        required
        style={{ marginRight: 10, padding: 8 }}
      />
      <input
        name="email"
        value={user.email}
        onChange={handleChange}
        placeholder="Email"
        type="email"
        required
        style={{ marginRight: 10, padding: 8 }}
      />
      <button type="submit" style={{ padding: "8px 16px" }}>
        {editingUser ? "Update" : "Add"} User
      </button>
      {editingUser && (
        <button
          type="button"
          onClick={() => setEditingUser(null)}
          style={{ marginLeft: 10, padding: "8px 16px" }}
        >
          Cancel
        </button>
      )}
    </form>
  );
}

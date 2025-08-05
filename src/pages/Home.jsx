import React, { useState, useEffect } from "react";
import UserForm from "../components/UserForm";
import UserList from "../components/UserList";
import axios from "axios";

const API_URL = "http://localhost:8080/api/users";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setUsers(res.data);
    } catch (err) {
      console.error("Failed to fetch users", err);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>User CRUD App</h1>
      <UserForm
        editingUser={editingUser}
        setEditingUser={setEditingUser}
        fetchUsers={fetchUsers}
      />
      <UserList
        users={users}
        setEditingUser={setEditingUser}
        fetchUsers={fetchUsers}
      />
    </div>
  );
}

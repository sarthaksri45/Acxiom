import React, { useState } from "react";

const AdminLogin = ({ onSuccess }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!username || !password) {
      setError("All fields are required");
      return;
    }

    // Hardcoded admin credentials (allowed)
    if (username === "admin" && password === "admin123") {
      localStorage.setItem("role", "admin");
      onSuccess();
    } else {
      setError("Invalid admin credentials");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded w-[400px]">
        <h2 className="text-3xl font-bold mb-4 text-center">
          Admin Login
        </h2>

        {error && (
          <p className="text-red-600 mb-3 text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border p-2 w-full mb-4"
        />

        <button
          onClick={handleLogin}
          className="bg-blue-600 text-white w-full py-2 font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default AdminLogin;

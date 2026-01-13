import React, { useState } from "react";

const UserLogin = ({ onSuccess }) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!name.trim()) {
      setError("User name is required");
      return;
    }

    localStorage.setItem("currentUser", name);
    localStorage.setItem("role", "user");
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-8 rounded 400px">
        <h2 className="text-3xl font-bold mb-4 text-center">
          User Login
        </h2>

        {error && (
          <p className="text-red-600 mb-3 text-center">{error}</p>
        )}

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full mb-4"
        />

        <button
          onClick={handleLogin}
          className="bg-green-600 text-white w-full py-2 font-bold"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default UserLogin;

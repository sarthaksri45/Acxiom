import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import UserLogin from "../component/Userlogin";

const User = () => {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (user) {
      setLoggedIn(true);
    }
  }, []);

  return (
    <div className="relative">
      
      {!loggedIn && (
        <UserLogin onSuccess={() => setLoggedIn(true)} />
      )}

      
      <div
        className={
          loggedIn
            ? "bg-amber-500 h-screen"
            : "bg-amber-500 h-screen blur-sm pointer-events-none"
        }
      >
        <h1 className="text-7xl font-bold pt-10 text-center">
          User Dashboard
        </h1>

        <div className="gap-20 flex items-center justify-center mt-10">
          <button
            className="bg-white px-12 py-12 text-4xl hover:text-6xl transition-all cursor-pointer"
            onClick={() => navigate("/issue")}
          >
            Issue Book
          </button>

          <button
            className="bg-white px-12 py-12 text-4xl hover:text-6xl transition-all cursor-pointer"
            onClick={() => navigate("/return")}
          >
            Return Book
          </button>
        </div>
      </div>
    </div>
  );
};

export default User;

import React from "react";
import { useNavigate } from "react-router-dom";

const Welcome = ({ user }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="welcome-card">
      <h1>Welcome, {user.firstName} {user.lastName}!</h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Welcome;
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
      <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit.</p>
         <p>Sequi corporis minima beatae non eligendi</p>
       <p>  Sequi corporis minima beatae non eligendi</p>
        <p>  adipisci quos illum nulla ab, fugiat aperiam dolore, </p>
        <p>  tempore nobis odit odio neque vero ratione dolores.</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
};

export default Welcome;
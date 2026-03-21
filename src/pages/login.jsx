import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = ({ setUser }) => {
  const [loginInput, setLoginInput] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const foundUser = users.find(
      u =>
        (u.username === loginInput || u.email === loginInput || u.phone === loginInput) &&
        u.password === password
    );
    if (foundUser) {
      setUser(foundUser);
      console.log("Login successful, full data:", foundUser);
      navigate("/welcome");
    } else alert("Invalid credentials");
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input type="text" placeholder="Username, Email or Phone" value={loginInput} onChange={e => setLoginInput(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
        <button type="submit">Login</button>
      </form>
      <p>Don't have an account? <Link to="/signup">Sign Up</Link></p>
    </div>
  );
};


export default Login;
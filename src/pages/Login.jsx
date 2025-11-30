import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = (e) => {
    e.preventDefault();

    // Store login details
    localStorage.setItem("role", role);
    localStorage.setItem("email", email);

    // Redirect user based on selected role
    if (role === "student") {
      navigate("/student-dashboard");
    } else if (role === "counselor") {
      navigate("/counselor-dashboard");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="counselor">Counselor</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

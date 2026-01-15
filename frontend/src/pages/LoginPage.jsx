import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email:"", password:""});

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
  e.preventDefault();
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", form);

    const { token, user } = res.data; // get token & user from backend
    localStorage.setItem("token", token);

    if (user.isAdmin) {
      alert("Admin login successful!");
      navigate("/admin-dashboard");  // Redirect admin to admin page
    } else {
      alert("Login successful!");
      navigate("/dashboard");        // Normal user goes to dashboard
    }

  } catch(err){
    console.error(err);
    alert(err.response?.data?.message || "Login failed");
  }
};


  return (
    <div className="auth-wrap">
      <div className="auth-card">
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="auth-close"
          title="Go back to homepage"
        >
          ❌
        </button>

        <h2 className="auth-title">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
          <button type="submit" className="auth-btn">Login</button>
         
        </form>
      </div>
    </div>
  );
}

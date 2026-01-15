import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Register.css";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", role: "student" });
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Send OTP
  const sendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", form);
      setMessage(res.data.message);
      setOtpSent(true);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error sending OTP");
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/verify-otp", { email: form.email, otp });
      setMessage(res.data.message);
      if (res.data.success) {
        setRegistrationComplete(true);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Error verifying OTP");
    }
  };

  // Resend OTP
  const resendOtp = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/resend-otp", { email: form.email });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error resending OTP");
    }
  };

  return (
    <div className="register-page">
      <button className="close-btn" onClick={() => navigate("/")}>×</button>

      <h1 className="register-title">Register to StudyHub</h1>

      {message && (
        <p className={registrationComplete ? "success-msg" : "info-msg"}>
          {message}
        </p>
      )}

      {!otpSent ? (
        <div className="register-form">
          <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} />

          <select name="role" value={form.role} onChange={handleChange}>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
            <option value="alumni">Alumni</option>
            <option value="visitor">Visitor</option>
          </select>

          <button className="auth-btn" onClick={sendOtp}>Send OTP</button>
        </div>
      ) : !registrationComplete ? (
        <div className="otp-section">
          <input type="text" placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
          <div className="otp-actions">
            <button onClick={verifyOtp}>Verify OTP</button>
            <button onClick={resendOtp}>Resend OTP</button>
          </div>
        </div>
      ) : (
        <div className="success-section">
          <p className="success-msg">🎉 You are successfully registered! Now login to explore.</p>
          <button className="auth-btn" onClick={() => navigate("/login")}>Go to Login</button>
        </div>
      )}
    </div>
  );
}

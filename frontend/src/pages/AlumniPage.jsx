import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Alumni.css";

export default function AlumniPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [alumni, setAlumni] = useState([]);

  const [requestName, setRequestName] = useState("");
  const [requestDept, setRequestDept] = useState("");
  const [requestEmail, setRequestEmail] = useState("");
  const [requestBatch, setRequestBatch] = useState("");

  // ================= Fetch approved alumni from backend =================
  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get("http://localhost:5000/api/alumni/approved", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAlumni(res.data);
      } catch (err) {
        console.error("Error fetching alumni:", err);
      }
    };
    fetchAlumni();
  }, []);

  // ================= Submit alumni request =================
  const handleRequest = async () => {
    if (!requestName || !requestDept || !requestEmail || !requestBatch) return;

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "http://localhost:5000/api/alumni/submit",
        {
          name: requestName,
          dept: requestDept,
          email: requestEmail,
          batch: requestBatch,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(`Your alumni request has been submitted!our admins will contact you through email for confirmation! ${requestName}!`);

      setRequestName("");
      setRequestDept("");
      setRequestEmail("");
      setRequestBatch("");
    } catch (err) {
      console.error("Request submission error:", err);
      alert("Failed to submit request");
    }
  };

  return (
    <div className="alumni-page">

      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>

      <h1 className="title">Our Proud Alumni</h1>
      <p className="subtitle">লক্ষ্যের পথে এগিয়ে চলা আমাদের সেরা শিক্ষার্থীরা</p>

      <div className="alumni-layout">

        {/* LEFT SIDE — Alumni List */}
        <div className="left-box">

          <input
            type="text"
            className="search-bar"
            placeholder="Search by name or department..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="alumni-list">
            {alumni
              .filter(a =>
                a.name.toLowerCase().includes(search.toLowerCase()) ||
                a.dept.toLowerCase().includes(search.toLowerCase())
              )
              .map(a => (
                <div key={a.id} className="alumni-row">
                  <div className="avatar">{a.name[0]}</div>

                  <div className="info">
                    <h3>{a.name}</h3>
                    <p><strong>{a.dept}</strong> • Batch {a.batch}</p>
                    <p className="work">{a.work || ""}</p>
                  </div>

                  <div className="contact">
                    {a.email}
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* RIGHT SIDE — Request Box */}
        <div className="right-box">

          <div className="request-header">Become an Alumni Member</div>

          <input
            type="text"
            placeholder="Full Name"
            className="input"
            value={requestName}
            onChange={(e) => setRequestName(e.target.value)}
          />

          <input
            type="text"
            placeholder="Department"
            className="input"
            value={requestDept}
            onChange={(e) => setRequestDept(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="input"
            value={requestEmail}
            onChange={(e) => setRequestEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Batch (e.g., 2020)"
            className="input"
            value={requestBatch}
            onChange={(e) => setRequestBatch(e.target.value)}
          />

          <button className="submit-btn" onClick={handleRequest}>
            Submit Request
          </button>
        </div>

      </div>
    </div>
  );
}

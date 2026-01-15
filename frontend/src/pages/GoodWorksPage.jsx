import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/GoodWorks.css";

export default function GoodWorksPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")) || { id: 1, name: "You" };

  const [works, setWorks] = useState([]);
  const [newWork, setNewWork] = useState({ name: "", dept: "", activity: "", proof: null });

  // Fetch approved works
  const fetchWorks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/goodworks/approved", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setWorks(res.data.sort((a, b) => new Date(b.date) - new Date(a.date)));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to fetch good works.");
    }
  };

  useEffect(() => {
    fetchWorks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!newWork.name.trim() || !newWork.dept.trim() || !newWork.activity.trim()) {
      return alert("Please fill all required fields!");
    }

    const formData = new FormData();
    formData.append("name", newWork.name.trim());
    formData.append("dept", newWork.dept.trim());
    formData.append("activity", newWork.activity.trim());
    if (newWork.proof) formData.append("proof", newWork.proof);

    try {
      await axios.post("http://localhost:5000/api/goodworks/upload", formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" },
      });
      alert("Your submission is sent for admin approval.");
      setNewWork({ name: "", dept: "", activity: "", proof: null });
      fetchWorks();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Submission failed!");
    }
  };

  return (
    <div className="goodworks-page">
      <h1 className="page-title">Good Works</h1>

      <div className="goodworks-container">
        {/* Feed of approved works */}
        <div className="works-feed">
          {works.length === 0 ? (
            <p className="empty-feed">No approved works yet. Be the first to contribute!</p>
          ) : (
            works.map(work => (
              <div key={work.id} className="work-card">
                <div className="work-header">
                  <div className="user-info">
                    <h3>{work.name}</h3>
                    <span className="dept">{work.dept}</span>
                  </div>
                  <span className="date">{new Date(work.date).toLocaleDateString("en-GB")}</span>
                </div>
                <p className="activity">{work.activity}</p>
                {work.proof_url && <img src={work.proof_url} alt="Proof" className="proof-img" />}
                <div className="work-footer">
                  <span className="points">{work.stars || 20} points</span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Submit new work */}
        <div className="submit-box">
          <h2>Submit Your Good Work</h2>
          <form onSubmit={handleSubmit} className="submit-form">
            <input
              type="text"
              placeholder="Your Name"
              value={newWork.name}
              onChange={e => setNewWork({ ...newWork, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Department"
              value={newWork.dept}
              onChange={e => setNewWork({ ...newWork, dept: e.target.value })}
            />
            <textarea
              placeholder="Describe your activity"
              value={newWork.activity}
              onChange={e => setNewWork({ ...newWork, activity: e.target.value })}
            />
            <input
              type="file"
              accept="image/*"
              onChange={e => setNewWork({ ...newWork, proof: e.target.files[0] })}
            />
            <button type="submit">Submit for Approval</button>
          </form>
        </div>
      </div>
    </div>
  );
}

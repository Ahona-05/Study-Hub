import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/BrightStudents.css";

export default function BrightStudentsPage() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);

  // Nomination form state
  const [studentName, setStudentName] = useState("");
  const [studentDept, setStudentDept] = useState("");
  const [achievement, setAchievement] = useState("");
  const [nominatedBy, setNominatedBy] = useState("");

  const BASE_URL = "http://localhost:5000/api/brightstudents"; // full backend URL

  // Fetch approved bright students
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/approved`);
        setStudents(res.data);
      } catch (err) {
        console.error("Error fetching bright students:", err);
      }
    };
    fetchStudents();
  }, []);

  // Submit a nomination
  const handleNomination = async () => {
    if (!studentName || !studentDept || !achievement || !nominatedBy) {
      alert("Please fill all fields!");
      return;
    }

    try {
      const token = localStorage.getItem("token"); // auth token
      const res = await axios.post(
        `${BASE_URL}/nominate`,
        {
          student_name: studentName,
          student_dept: studentDept,
          achievement,
          nominated_by: nominatedBy,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (res.status === 200) {
        alert("Nomination submitted successfully!");
        setStudentName("");
        setStudentDept("");
        setAchievement("");
        setNominatedBy("");
      }
    } catch (err) {
      console.error("Server error while submitting nomination:", err.response || err);
      alert("Server error while submitting nomination");
    }
  };

  return (
    <div className="bright-page">
      <button className="back-btn" onClick={() => navigate("/dashboard")}>
        ← Back
      </button>
      <h1 className="title">Bright Students</h1>
      <p className="subtitle">Celebrating Excellence and Impact</p>

      <div className="content-wrapper">
        {/* Approved Students List */}
        <div className="students-list">
          <h2>Top Achievers</h2>
          {students.length === 0 ? (
            <p className="empty-msg">No bright students yet.</p>
          ) : (
            students.map((s) => (
              <div key={s.id} className="student-card">
                <div className="avatar">{s.student_name[0]}</div>
                <div className="info">
                  <h3>{s.student_name}</h3>
                  <p><strong>Dept:</strong> {s.student_dept}</p>
                  <p className="achievement">{s.achievement}</p>
                  <p className="nominated-by">Nominated by: {s.nominated_by}</p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Nomination Form */}
        <div className="nomination-box">
          <h2>Nominate a Student</h2>
          <input
            type="text"
            placeholder="Student Name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Department"
            value={studentDept}
            onChange={(e) => setStudentDept(e.target.value)}
          />
          <textarea
            placeholder="Achievement / Reason for Nomination"
            value={achievement}
            onChange={(e) => setAchievement(e.target.value)}
          ></textarea>
          <input
            type="text"
            placeholder="Nominated By (Faculty / Alumni)"
            value={nominatedBy}
            onChange={(e) => setNominatedBy(e.target.value)}
          />
          <button className="submit-btn" onClick={handleNomination}>
            Submit Nomination
          </button>
        </div>
      </div>
    </div>
  );
}

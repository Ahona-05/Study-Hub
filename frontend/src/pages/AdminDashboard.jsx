import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/AdminDashboard.css";

const AdminDashboard = () => {
  const [pendingItems, setPendingItems] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("pending");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  // ================= FETCH PENDING ITEMS =================
  const fetchPending = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/pending", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPendingItems(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching pending items");
    }
  }, [token]);

  // ================= FETCH USERS =================
  const fetchUsers = useCallback(async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setMessage("Error fetching users");
    }
  }, [token]);

  useEffect(() => {
    fetchPending();
    fetchUsers();
  }, [fetchPending, fetchUsers]);

  // ================= HANDLE APPROVE / REJECT =================
  const handleAction = async (itemId, type, action) => {
    try {
      let reason = "";
      if (action === "reject") {
        reason = prompt("Reason for rejection:");
        if (!reason) return;
      }

      await axios.post(
        "http://localhost:5000/api/admin/action",
        { item_id: itemId, type, action, reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchPending();
    } catch (err) {
      console.error(err);
      alert("Action failed");
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleString("en-GB");
  };

  return (
    <div className="admin-dashboard">
      <button className="admin-close" onClick={() => navigate("/login")}>❌</button>
      <h1>Admin Dashboard</h1>

      <div className="admin-tabs">
        <button
          className={activeTab === "pending" ? "active" : ""}
          onClick={() => setActiveTab("pending")}
        >
          Pending Items
        </button>
        <button
          className={activeTab === "users" ? "active" : ""}
          onClick={() => setActiveTab("users")}
        >
          Users List
        </button>
      </div>

      {message && <p className="admin-message">{message}</p>}

      {/* ================= PENDING ITEMS ================= */}
      {activeTab === "pending" && (
        <div className="pending-list">
          {pendingItems.length === 0 ? (
            <p>No pending items</p>
          ) : (
            pendingItems.map((item) => (
              <div key={`${item.type}-${item.id}`} className="pending-card">
                <h3>{item.type.toUpperCase()}</h3>
                <p><b>Title:</b> {item.title || item.activity || "N/A"}</p>
                <p><b>Uploader:</b> {item.uploader_name || item.user_name || item.name || "Anonymous"}</p>

                {/* Helpdesk */}
                {item.type === "helpdesk" && item.category && (
                  <p><b>Category:</b> {item.category}</p>
                )}

                {/* Alumni */}
                {item.type === "alumni" && (
                  <>
                    {item.dept && <p><b>Dept:</b> {item.dept}</p>}
                    {item.batch && <p><b>Batch:</b> {item.batch}</p>}
                    {item.email && <p><b>Email:</b> {item.email}</p>}
                  </>
                )}

                {/* Goodworks */}
                {item.type === "goodwork" && item.proof_url && (
                  <img src={item.proof_url} alt="Proof" className="proof-img" />
                )}

                {/* Workshops */}
                {item.type === "workshop" && (
                  <>
                    {item.date && <p><b>Date:</b> {formatDate(item.date)}</p>}
                    {item.fee && <p><b>Fee:</b> {item.fee}</p>}
                    {item.description && <p><b>Description:</b> {item.description}</p>}
                  </>
                )}

                {/* Bright Students */}
                {item.type === "brightstudent" && (
                  <>
                    {item.dept && <p><b>Dept:</b> {item.dept}</p>}
                    {item.achievement && <p><b>Achievement:</b> {item.achievement}</p>}
                    {item.nominated_by && <p><b>Nominated By:</b> {item.nominated_by}</p>}
                  </>
                )}

                <div className="action-buttons">
                  <button onClick={() => handleAction(item.id, item.type, "approve")}>Approve ✅</button>
                  <button onClick={() => handleAction(item.id, item.type, "reject")}>Reject ❌</button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ================= USERS LIST ================= */}
      {activeTab === "users" && (
        <div className="users-list">
          {users.length === 0 ? (
            <p>No users found</p>
          ) : (
            users.map(user => (
              <div key={user.id} className="user-card">
                <h3>{user.name} ({user.role})</h3>
                <p><b>Email:</b> {user.email}</p>
                <p><b>Dept:</b> {user.dept || "N/A"}</p>
                <p><b>Points:</b> {user.points}</p>
                <p><b>Streak:</b> {user.streak}</p>
                <p><b>Rank:</b> {user.user_rank}</p>

                <h4>Recent Tasks:</h4>
                {user.recentTasks.length === 0 ? (
                  <p>No tasks</p>
                ) : (
                  <ul>
                    {user.recentTasks.map(task => (
                      <li key={task.id}>
                        {task.text} {task.done ? "(Done)" : "(Pending)"}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;

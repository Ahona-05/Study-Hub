import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/Profile.css";

export default function ProfilePage() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [activities, setActivities] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({ name: "", dept: "", bio: "" });

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) window.location.href = "/login";
    fetchProfile();
    fetchTasks();
    fetchActivities();
  }, []);

  const fetchProfile = async () => {
    const res = await axios.get("http://localhost:5000/api/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setUser(res.data);
    setEditData({ name: res.data.name, dept: res.data.dept, bio: res.data.bio || "" });
  };

  const fetchTasks = async () => {
    const res = await axios.get("http://localhost:5000/api/profile/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  const fetchActivities = async () => {
    const res = await axios.get("http://localhost:5000/api/profile/activities", {
      headers: { Authorization: `Bearer ${token}` },
    });
    setActivities(res.data);
  };

  const updateProfile = async () => {
    await axios.put(
      "http://localhost:5000/api/profile/update",
      editData,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setEditMode(false);
    fetchProfile();
    fetchActivities();
  };

  const handlePhotoUpload = async (e) => {
    if (!e.target.files[0]) return;
    const formData = new FormData();
    formData.append("image", e.target.files[0]);
    const res = await axios.post(
      "http://localhost:5000/api/profile/upload-photo",
      formData,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setUser({ ...user, profilePic: res.data.profilePic });
    fetchActivities();
  };

  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post(
      "http://localhost:5000/api/profile/task",
      { text: newTask },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setNewTask("");
    fetchTasks();
    fetchActivities();
  };

  const toggleTask = async (taskId) => {
    await axios.put(
      `http://localhost:5000/api/profile/task/${taskId}/done`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchTasks();
    fetchActivities();
    fetchProfile();
  };

  const deleteAccount = async () => {
    if (!window.confirm("Are you sure?")) return;
    await axios.delete("http://localhost:5000/api/profile/delete", {
      headers: { Authorization: `Bearer ${token}` },
    });
    localStorage.clear();
    window.location.href = "/login";
  };

  if (!user) return <h3>Loading...</h3>;

  return (
    <div className="profile-container">
      <div className="profile-card">
        <div className="profile-photo-section">
          <img src={user.profilePic || "/default.png"} className="profile-photo" />
          <input type="file" onChange={handlePhotoUpload} className="upload-btn" />
        </div>

        <div className="profile-info">
          {!editMode ? (
            <>
              <h2>{user.name}</h2>
              <p>{user.role.toUpperCase()}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Department:</b> {user.dept}</p>
              <p><b>Bio:</b> {user.bio || "Not added"}</p>
              <p><b>Points:</b> {user.points}</p>
              <button onClick={() => setEditMode(true)}>Edit Profile</button>
            </>
          ) : (
            <>
              <input value={editData.name} onChange={(e) => setEditData({ ...editData, name: e.target.value })} />
              <input value={editData.dept} onChange={(e) => setEditData({ ...editData, dept: e.target.value })} />
              <textarea value={editData.bio} onChange={(e) => setEditData({ ...editData, bio: e.target.value })} />
              <button onClick={updateProfile}>Save</button>
              <button onClick={() => setEditMode(false)}>Cancel</button>
            </>
          )}
        </div>
      </div>

      <div className="tasks-section">
        <h3>Tasks</h3>
        <div className="task-input">
          <input value={newTask} onChange={(e) => setNewTask(e.target.value)} placeholder="New Task" />
          <button onClick={addTask}>Add</button>
        </div>
        <ul>
          {tasks.map((t) => (
            <li key={t.id}>
              <input type="checkbox" checked={t.done} onChange={() => toggleTask(t.id)} />
              {t.text} ({t.points} pts)
            </li>
          ))}
        </ul>
      </div>

      <div className="activities-section">
        <h3>Activity Log</h3>
        <ul>
          {activities.map((a) => (
            <li key={a.id}>
              {a.action} <span className="time">{new Date(a.created_at).toLocaleString()}</span> (+{a.points})
            </li>
          ))}
        </ul>
      </div>

      <button className="delete-btn" onClick={deleteAccount}>Delete Account</button>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Feed.css";

export default function FeedPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");
  const [filter, setFilter] = useState("all");

  // ---------- FORMAT DATE ----------
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-GB") + " " + d.toLocaleTimeString();
  };

  // ---------- FETCH ALL APPROVED POSTS ----------
  const fetchPosts = async () => {
    try {
      // Notes
      const notesRes = await axios.get("http://localhost:5000/api/notes", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const notes = notesRes.data.map((n) => ({
        id: n.id,
        type: "note",
        category: n.course_name || "General",
        user: n.uploader || "Anonymous",
        tag: "Notes",
        content: n.title || "",
        file: n.file_url || null,
        created_at: n.created_at,
      }));

      // Helpdesk
      const helpRes = await axios.get(
        "http://localhost:5000/api/helpdesk/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const helps = helpRes.data.map((h) => ({
        id: h.id,
        type: "help",
        category: h.category || "Help",
        user: h.user_name || "Anonymous",
        tag: "Helpdesk",
        content: h.content || "",
        file: h.image_url || null,
        created_at: h.created_at,
      }));

      // Workshops
      const workshopRes = await axios.get(
        "http://localhost:5000/api/workshops/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const workshops = workshopRes.data.map((w) => ({
        id: w.id,
        type: "workshop",
        category: "Workshop / Event",
        user: w.organizer || "Campus",
        tag: "Workshop / Event",
        content:
          `Title: ${w.title}\nLocation: ${w.location}\nDate: ${formatDate(
            w.date
          )}\nFee: ৳${w.fee || 0}\nDescription: ${w.description || ""}`,
        file: null,
        created_at: w.created_at,
      }));

      // Good Works
      const goodWorksRes = await axios.get(
        "http://localhost:5000/api/goodworks/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const goodWorks = goodWorksRes.data.map((g) => ({
        id: g.id,
        type: "goodwork",
        category: "Good Work",
        user: g.name || "Anonymous",
        tag: "Good Work",
        content: `Department: ${g.dept}\nActivity: ${g.activity}\nStars: ${g.stars || 0}`,
        file: g.proof_url || null,
        created_at: g.date || g.created_at,
      }));

      // Alumni
      const alumniRes = await axios.get(
        "http://localhost:5000/api/alumni/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const alumniPosts = alumniRes.data.map((a) => ({
        id: a.id,
        type: "alumni",
        category: "Alumni",
        user: a.name || "Anonymous",
        tag: "Alumni",
        content: `Department: ${a.dept}\nBatch: ${a.batch}\nEmail: ${a.email}`,
        file: null,
        created_at: a.created_at,
      }));

      // Bright Students
      const brightRes = await axios.get(
        "http://localhost:5000/api/brightstudents/approved",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const brightPosts = brightRes.data.map((b) => ({
        id: b.id,
        type: "brightstudent",
        category: "Bright Student",
        user: b.student_name || "Anonymous",
        tag: "Bright Student",
        content: `Department: ${b.student_dept}\nAchievement: ${b.achievement}\nNominated By: ${b.nominated_by}`,
        file: null,
        created_at: b.created_at,
      }));

      // COMBINE AND SORT BY DATE DESC
      const combined = [
        ...notes,
        ...helps,
        ...workshops,
        ...goodWorks,
        ...alumniPosts,
        ...brightPosts,
      ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

      setPosts(combined);
    } catch (err) {
      console.error("Feed error:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // ---------- COMMENTS ----------
  const fetchComments = async (helpId) => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/helpdesk/${helpId}/comments`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const addComment = async (helpId) => {
    if (!newComment.trim()) return;

    try {
      await axios.post(
        `http://localhost:5000/api/helpdesk/${helpId}/comment`,
        { content: newComment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewComment("");
      fetchComments(helpId);
    } catch {
      alert("Failed to add comment");
    }
  };

  // ---------- OPEN / CLOSE ----------
  const openPost = (post) => {
    setSelectedPost(post);
    if (post.type === "help") fetchComments(post.id);
  };
  const closePost = () => {
    setSelectedPost(null);
    setComments([]);
    setNewComment("");
  };

  return (
    <div className="feed-body">
      <header className="feed-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
        <h1 className="feed-title">Campus Feed</h1>

        {/* CATEGORY FILTER */}
        <div className="feed-filters">
          {["all", "note", "help", "workshop", "goodwork", "alumni", "brightstudent"].map(
            (c) => (
              <button
                key={c}
                className={filter === c ? "active" : ""}
                onClick={() => setFilter(c)}
              >
                {c === "note"
                  ? "Notes"
                  : c === "help"
                  ? "Helpdesk"
                  : c === "workshop"
                  ? "Workshops"
                  : c === "goodwork"
                  ? "Good Works"
                  : c === "alumni"
                  ? "Alumni"
                  : c === "brightstudent"
                  ? "Bright Students"
                  : "All"}
              </button>
            )
          )}
        </div>
      </header>

      {selectedPost ? (
        <div className="post-modal">
          <div className="modal-content">
            <button className="close-btn" onClick={closePost}>Close</button>

            <div className="post-top">
              <img src={selectedPost.avatar || "/images/default.png"} className="pfp" alt="" />
              <div>
                <h3>{selectedPost.user}</h3>
                <span className="tag">{selectedPost.tag}</span>
              </div>
            </div>

            <pre className="text">{selectedPost.content}</pre>

            {selectedPost.file && (
              selectedPost.type === "goodwork" ? (
                <img src={selectedPost.file} className="modal-img" alt="Proof" />
              ) : (
                <a href={selectedPost.file} target="_blank" rel="noreferrer">
                  View / Download File
                </a>
              )
            )}

            {selectedPost.type === "help" && (
              <div className="comments-section">
                <h4>Comments</h4>
                {comments.map((c) => (
                  <div key={c.id} className="comment-card">
                    <strong>{c.user_name}:</strong> {c.content}
                  </div>
                ))}
                <textarea
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment..."
                  className="comment-input"
                />
                <button onClick={() => addComment(selectedPost.id)}>Add Comment</button>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="feed-grid">
          {posts.filter(p => filter === "all" || p.type === filter).length === 0 ? (
            <p>No approved posts yet.</p>
          ) : (
            posts
              .filter((p) => filter === "all" || p.type === filter)
              .map((p) => (
                <div key={`${p.type}-${p.id}`} className="post-box" onClick={() => openPost(p)}>
                  <div className="post-top">
                    <img src={p.avatar || "/images/default.png"} className="pfp" alt="" />
                    <div>
                      <h3>{p.user}</h3>
                      <span className="tag">{p.tag}</span>
                    </div>
                  </div>
                  <p className="text">
                    {p.content && p.content.length > 140
                      ? p.content.slice(0, 140) + "..."
                      : p.content}
                  </p>
                </div>
              ))
          )}
        </div>
      )}
    </div>
  );
}

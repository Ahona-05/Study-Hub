import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/HelpDesk.css";

export default function HelpDeskPage() {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");
  const [category, setCategory] = useState("Study Help");
  const [file, setFile] = useState(null);

  const user = { id: 1, name: "You" }; // replace with actual auth user

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/helpdesk/approved");
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchPosts(); }, []);

  const handlePost = async () => {
    if (!newPost.trim()) return alert("Cannot post empty content");

    const formData = new FormData();
    formData.append("user_id", user.id);
    formData.append("content", newPost);
    formData.append("category", category);
    if (file) formData.append("image", file);

    try {
      await axios.post("http://localhost:5000/api/helpdesk/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      alert("Post submitted for admin approval!");
      setNewPost(""); setCategory("Study Help"); setFile(null);
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert("Failed to submit post");
    }
  };

  return (
    <div className="help-body">
      <header className="help-header">
        <h1 className="help-title">Campus Help Hub</h1>
      </header>

      <div className="new-post">
        <textarea
          placeholder="Write your question here..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <input type="file" onChange={(e) => setFile(e.target.files[0])} />
        <div className="post-actions">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Study Help</option>
            <option>Career Advice</option>
            <option>Event Guidance</option>
            <option>Project Support</option>
          </select>
          <button onClick={handlePost}>Post</button>
        </div>
      </div>

      <div className="help-grid">
        {posts.map((post) => (
          <div key={post.id} className="help-card">
            {post.image_url && <img src={post.image_url} alt="" className="help-image" />}
            <h3>{post.user_name}</h3>
            <p>{post.content}</p>
            <span className="ribbon">{post.category}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

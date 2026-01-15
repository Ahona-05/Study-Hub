import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Notes.css";

export default function NotesPage() {
  const token = localStorage.getItem("token");

  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    courseName: "",
    level: "",
    term: "",
    file: null,
    fileName: "",
  });

  // ================= FETCH NOTES =================
  const fetchNotes = async (query = "") => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/notes?search=${query}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNotes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // ================= HANDLERS =================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, file, fileName: file.name }));
    }
  };

  const handleUpload = async () => {
    if (
      !formData.title ||
      !formData.description ||
      !formData.courseName ||
      !formData.level ||
      !formData.term ||
      !formData.file
    ) {
      alert("Please fill all fields");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("course_name", formData.courseName);
    data.append("level", formData.level);
    data.append("term", formData.term);
    data.append("file", formData.file);

    try {
      await axios.post("http://localhost:5000/api/notes/upload", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("Note uploaded! Waiting for admin approval.");
      setShowUploadModal(false);
      setFormData({
        title: "",
        description: "",
        courseName: "",
        level: "",
        term: "",
        file: null,
        fileName: "",
      });
      fetchNotes();
    } catch (err) {
      alert("Upload failed");
    }
  };

  // ================= GROUP NOTES =================
  const groupedNotes = notes.reduce((acc, note) => {
    const key = `${note.level} - ${note.term}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(note);
    return acc;
  }, {});

  return (
    <div className="notes-page">
      {/* HEADER */}
      <header className="notes-header">
        <div className="header-container">
          <h1 className="header-title">Campus Notes</h1>
          <button className="upload-btn" onClick={() => setShowUploadModal(true)}>
            Upload Note
          </button>
        </div>
      </header>

      {/* SEARCH */}
      <div className="search-section">
        <input
          className="search-input"
          placeholder="Search by title..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            fetchNotes(e.target.value);
          }}
        />
      </div>

      {/* NOTES */}
      <main className="notes-main">
        {Object.entries(groupedNotes).map(([group, list]) => (
          <div key={group} className="category-section">
            <h2 className="category-title">{group}</h2>
            <div className="notes-grid">
              {list.map((note) => (
                <div className="note-card" key={note.id}>
                  <div className="note-content">
                    <div className="course-badge">{note.courseName}</div>
                    <h3 className="note-title">{note.title}</h3>
                    <p className="note-description">{note.description}</p>
                    <p className="note-uploader">Uploaded by: {note.uploader_name}</p>

                    <a
                      href={note.file_url}
                      target="_blank"
                      rel="noreferrer"
                      className="download-btn"
                    >
                      Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>

      {/* UPLOAD MODAL */}
      {showUploadModal && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h2 className="modal-title">Upload New Note</h2>
              <button
                className="modal-close"
                onClick={() => setShowUploadModal(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Title</label>
                <input
                  name="title"
                  className="form-input"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  name="description"
                  className="form-textarea"
                  value={formData.description}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Course Name</label>
                <input
                  name="courseName"
                  className="form-input"
                  value={formData.courseName}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-row">
                <select
                  name="level"
                  className="form-select"
                  value={formData.level}
                  onChange={handleInputChange}
                >
                  <option value="">Level</option>
                  <option>Level 1</option>
                  <option>Level 2</option>
                  <option>Level 3</option>
                  <option>Level 4</option>
                </select>

                <select
                  name="term"
                  className="form-select"
                  value={formData.term}
                  onChange={handleInputChange}
                >
                  <option value="">Term</option>
                  <option>Term 1</option>
                  <option>Term 2</option>
                  <option>Summer</option>
                </select>
              </div>

              <div className="form-group">
                <input
                  type="file"
                  className="form-file"
                  onChange={handleFileChange}
                />
                {formData.fileName && (
                  <p className="file-name">{formData.fileName}</p>
                )}
              </div>

              <div className="modal-actions">
                <button
                  className="btn-cancel"
                  onClick={() => setShowUploadModal(false)}
                >
                  Cancel
                </button>
                <button className="btn-submit" onClick={handleUpload}>
                  Upload
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Events.css";

export default function EventsPage() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user")) || { id: 1, name: "You" };

  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    location: "",
    description: "",
    fee: "",
  });

  /* ================= FETCH APPROVED EVENTS ================= */
  const fetchEvents = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/workshops/approved"
      );
      setEvents(res.data);
    } catch (err) {
      console.error("Failed to fetch events", err);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  /* ================= SUBMIT NEW EVENT ================= */
  const handleSubmit = async () => {
    if (!newEvent.title || !newEvent.date || !newEvent.location) {
      return alert("Title, date and location are required");
    }

    try {
      const res = await axios.post(
        "http://localhost:5000/api/workshops/upload",
        {
          ...newEvent,
          uploader_id: user.id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(res.data.message);
      setNewEvent({ title: "", date: "", location: "", description: "", fee: "" });
    } catch (err) {
      alert("Failed to submit event");
    }
  };

  /* ================= EVENT CLASSIFICATION ================= */
  const today = new Date();

  const running = events.filter(ev =>
    new Date(ev.date).toDateString() === today.toDateString()
  );

  const upcoming = events.filter(ev => new Date(ev.date) > today);

  const past = events.filter(ev => new Date(ev.date) < today);

  /* ================= UI ================= */
  return (
    <div className="events-body">
      <div className="events-header">
        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Dashboard
        </button>
        <h1>Campus Events & Workshops</h1>
        <p>Discover, publish, and participate in campus activities</p>
      </div>

      {/* ================= CREATE EVENT ================= */}
      <div className="create-event-card">
        <h3>Publish New Event</h3>

        <input
          placeholder="Event Title"
          value={newEvent.title}
          onChange={e => setNewEvent({ ...newEvent, title: e.target.value })}
        />

        <input
          type="date"
          value={newEvent.date}
          onChange={e => setNewEvent({ ...newEvent, date: e.target.value })}
        />

        <input
          placeholder="Location"
          value={newEvent.location}
          onChange={e => setNewEvent({ ...newEvent, location: e.target.value })}
        />

        <input
          type="number"
          placeholder="Fee (optional)"
          value={newEvent.fee}
          onChange={e => setNewEvent({ ...newEvent, fee: e.target.value })}
        />

        <textarea
          placeholder="Description (optional)"
          value={newEvent.description}
          onChange={e => setNewEvent({ ...newEvent, description: e.target.value })}
        />

        <button onClick={handleSubmit}>Submit for Admin Approval</button>
      </div>

      {/* ================= RUNNING EVENTS ================= */}
      <Section title="Running Today" color="green" data={running} onSelect={setSelectedEvent} />

      {/* ================= UPCOMING EVENTS ================= */}
      <Section title="Upcoming Events" color="blue" data={upcoming} onSelect={setSelectedEvent} />

      {/* ================= PAST EVENTS ================= */}
      <Section title="Past Events" color="gray" data={past} onSelect={setSelectedEvent} />

      {/* ================= MODAL ================= */}
      {selectedEvent && (
        <div className="event-modal">
          <div className="modal-box">
            <span className="close" onClick={() => setSelectedEvent(null)}>×</span>

            <h2>{selectedEvent.title}</h2>
            <p><strong>Date:</strong> {new Date(selectedEvent.date).toDateString()}</p>
            <p><strong>Location:</strong> {selectedEvent.location}</p>
            <p><strong>Organized by:</strong> {selectedEvent.organizer}</p>
            <p>{selectedEvent.description}</p>
            <p><strong>Fee:</strong> ৳{selectedEvent.fee || 0}</p>

            <button className="register-btn">Register Interest</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================= SECTION COMPONENT ================= */
function Section({ title, color, data, onSelect }) {
  return (
    <div className="event-section">
      <h2 className={`section-title ${color}`}>{title}</h2>

      {data.length === 0 ? (
        <p className="empty-text">No events available</p>
      ) : (
        <div className="event-grid">
          {data.map(ev => (
            <div key={ev.id} className="event-card" onClick={() => onSelect(ev)}>
              <h3>{ev.title}</h3>
              <p className="date">{new Date(ev.date).toDateString()}</p>
              <p className="location">{ev.location}</p>
              <p className="poster">Posted by {ev.organizer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

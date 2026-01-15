import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/RisingStars.css";

export default function RisingStarsPage() {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const fetchStars = async () => {
      try {
        // No need for auth token since your backend route is public
        const res = await axios.get("http://localhost:5000/api/rising-stars");
        setStars(res.data);
      } catch (err) {
        console.error("Error fetching rising stars:", err);
      }
    };
    fetchStars();
  }, []);

  const getRank = (index) => {
    if (index === 0) return "1st";
    if (index === 1) return "2nd";
    if (index === 2) return "3rd";
    return null;
  };

  return (
    <div className="rising-stars-page">
      <h1 className="page-title">Rising Stars</h1>
      <p className="subtitle">
        Our top contributors with outstanding achievements
      </p>

      <div className="stars-grid">
        {stars.length === 0 ? (
          <p>No rising stars yet.</p>
        ) : (
          stars.map((user, index) => (
            <div key={user.id} className="star-card">
              {index < 3 && (
                <div className={`rank-badge rank-${index + 1}`}>{getRank(index)}</div>
              )}

              <div className="star-header">
                <img
                  src={user.profile_picture || "/default-profile.png"} // <-- fixed field name
                  alt={user.name}
                  className="profile-photo"
                />
                <div className="user-info">
                  <h2>{user.name}</h2>
                  <p className="dept">{user.dept || "No Dept"}</p>
                  <p className="points">{user.points} Points</p>
                </div>
              </div>

              <div className="achievements">
                {user.notes_approved > 0 && (
                  <span className="achievement">Notes: {user.notes_approved}</span>
                )}
                {user.helpdesk_helped > 0 && (
                  <span className="achievement">Helpdesk: {user.helpdesk_helped}</span>
                )}
                {user.goodworks_approved > 0 && (
                  <span className="achievement">Good Works: {user.goodworks_approved}</span>
                )}
                {user.workshops_posted > 0 && (
                  <span className="achievement">Workshops: {user.workshops_posted}</span>
                )}
                {user.alumni_status > 0 && <span className="achievement">Alumni</span>}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

// backend/controllers/risingStarController.js
const db = require("../config/db");

// Get rising stars (points >= 50)
exports.getRisingStars = (req, res) => {
  const sql = `
    SELECT id, name, dept, profilePic AS profile_photo, points,
           notes_approved, helpdesk_helped, goodworks_approved, workshops_posted, alumni_status
    FROM users
    WHERE points >= 50
    ORDER BY points DESC
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.error("RisingStars DB Error:", err);
      return res.status(500).json({ message: err.message });
    }
    res.json(results);
  });
};

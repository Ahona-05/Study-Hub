const db = require("../config/db");

// ================= UPLOAD NEW WORKSHOP/EVENT =================
exports.uploadWorkshop = (req, res) => {
  const { title, date, location, description, fee } = req.body;
  const uploader_id = req.user.id; // get from auth middleware

  if (!title || !date || !location)
    return res.status(400).json({ message: "Required fields missing" });

  const sql = `

    INSERT INTO workshops 
     (title, date, location, description, fee, uploader_id, status) 
     VALUES (?, ?, ?, ?, ?, ?, 'pending')

  `;

  db.query(
    sql,
    [title, date, location, description || "", fee || 0, uploader_id],
    (err, result) => {
      if (err) return res.status(500).json({ message: err.message });

      // Update user points for posting a workshop/event
      const sqlUpdatePoints = `
        UPDATE users
        SET points = points + 10,
            workshops_posted = workshops_posted + 1
        WHERE id = ?
      `;
      db.query(sqlUpdatePoints, [uploader_id], (err2) => {
        if (err2) console.error("Error updating user points:", err2);
      });

      res.json({ message: "Workshop submitted for admin approval", id: result.insertId });
    }
  );
};

// ================= GET PENDING WORKSHOPS (ADMIN) =================
exports.getPendingWorkshops = (req, res) => {
  const sql = `
    SELECT w.id, w.title, w.date, w.location, w.description, w.fee, u.name AS uploader_name, w.created_at
    FROM workshops w
    JOIN users u ON u.id = w.uploader_id
    WHERE w.status='pending'
    ORDER BY w.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// ================= APPROVE/REJECT WORKSHOP (ADMIN) =================
exports.handleAction = (req, res) => {
  const { workshop_id, action, reason } = req.body;

  if (!workshop_id || !action)
    return res.status(400).json({ message: "Invalid request" });

  const sql =
    action === "approve"
      ? `UPDATE workshops SET status='approved', rejection_reason=NULL WHERE id=?`
      : `UPDATE workshops SET status='rejected', rejection_reason=? WHERE id=?`;

  const values = action === "approve" ? [workshop_id] : [reason || "No reason", workshop_id];

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json({ message: err.message });

    // ✅ If approved, update user points
    if (action === "approve") {
      // First get uploader_id
      const getUploaderSql = "SELECT uploader_id FROM workshops WHERE id=?";
      db.query(getUploaderSql, [workshop_id], (err2, result) => {
        if (err2 || !result.length) {
          console.error("Error fetching uploader_id for points:", err2);
          return res.json({ message: "Workshop approved (points not updated)" });
        }

        const uploader_id = result[0].uploader_id;
        const sqlUpdatePoints = `
          UPDATE users
          SET points = points + 10,
              workshops_posted = workshops_posted + 1
          WHERE id = ?
        `;
        db.query(sqlUpdatePoints, [uploader_id], (err3) => {
          if (err3) console.error("Error updating user points:", err3);
          res.json({ message: "Workshop approved & points added (+10)" });
        });
      });
    } else {
      res.json({ message: "Workshop rejected" });
    }
  });
};

// ================= GET APPROVED WORKSHOPS FOR FEED =================
exports.getApprovedWorkshops = (req, res) => {
  const sql = `
    SELECT w.id, w.title, w.date, w.location, w.description, w.fee, u.name AS organizer, w.created_at
    FROM workshops w
    JOIN users u ON u.id = w.uploader_id
    WHERE w.status='approved'
    ORDER BY w.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

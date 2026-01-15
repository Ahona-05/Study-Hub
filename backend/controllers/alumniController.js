const db = require("../config/db");

// ================= Submit Alumni Request =================
exports.submitRequest = (req, res) => {
  const user_id = req.user.id; // logged-in user
  const { name, dept, email, batch } = req.body;

  if (!name || !dept || !email || !batch) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const sql = `
    INSERT INTO alumni_requests (user_id, name, dept, email, batch,status)
    VALUES (?, ?, ?, ?, ?,'pending')
  `;

  db.query(sql, [user_id, name, dept, email, batch], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });

    res.json({ message: "Alumni request submitted for admin approval", requestId: result.insertId });
  });
};

// ================= Get Approved Alumni =================
exports.getApprovedAlumni = (req, res) => {
  const sql = `
    SELECT u.id, u.name, u.email, u.dept, u.points, a.batch
    FROM alumni_requests a
    JOIN users u ON u.id = a.user_id
    WHERE a.status='approved'
    ORDER BY u.points DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// ================= Admin Approve Alumni =================
exports.approveAlumni = (req, res) => {
  const { requestId } = req.body;

  const getUserSql = "SELECT user_id FROM alumni_requests WHERE id=? AND status='pending'";
  db.query(getUserSql, [requestId], (err, results) => {
    if (err || results.length === 0) {
      return res.status(404).json({ message: "Request not found or already processed" });
    }

    const user_id = results[0].user_id;

    const approveSql = `
      UPDATE alumni_requests SET status='approved' WHERE id=?
    `;
    db.query(approveSql, [requestId], (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });

      // Add points to user
      const pointsSql = `
        UPDATE users
        SET points = points + 20,
            alumni_status = 1
        WHERE id = ?
      `;
      db.query(pointsSql, [user_id], (err3) => {
        if (err3) console.error("Error adding points:", err3);
        res.json({ message: "Alumni approved & points added (+20)" });
      });
    });
  });
};

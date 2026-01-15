const db = require("../config/db");

// ================= Submit a bright student nomination =================
exports.submitNomination = (req, res) => {
  const { student_name, student_dept, achievement, nominated_by } = req.body;

  if (!student_name || !student_dept || !achievement || !nominated_by) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // INSERT into bright_students with status = 'pending'
  const sql = `
    INSERT INTO bright_students
    (student_name, student_dept, achievement, nominated_by, status)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [student_name, student_dept, achievement, nominated_by, 'pending'], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Nomination submitted successfully", nominationId: result.insertId });
  });
};

// ================= Get approved bright students =================
exports.getApprovedBrightStudents = (req, res) => {
  const sql = `
    SELECT * FROM bright_students
    WHERE status='approved'
    ORDER BY created_at DESC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// ================= Admin approves/rejects a bright student =================
exports.handleApproval = (req, res) => {
  const { id, action } = req.body; // action = 'approve' or 'reject'

  if (!id || !action) return res.status(400).json({ message: "Invalid request" });

  const sqlUpdateStatus =
    action === "approve"
      ? `UPDATE bright_students SET status='approved' WHERE id=?`
      : `UPDATE bright_students SET status='rejected' WHERE id=?`;

  db.query(sqlUpdateStatus, [id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });

    if (action === "approve") {
      // Award 25 points to the student in users table
      const sqlAwardPoints = `
        UPDATE users u
        JOIN bright_students b ON u.name = b.student_name
        SET u.points = u.points + 25, u.bright_students_awarded = u.bright_students_awarded + 1
        WHERE b.id = ?
      `;
      db.query(sqlAwardPoints, [id], (err2) => {
        if (err2) console.error("Error awarding points:", err2);
        return res.json({ message: "Bright student approved & points awarded" });
      });
    } else {
      return res.json({ message: "Bright student rejected" });
    }
  });
};

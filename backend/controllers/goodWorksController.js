const db = require("../config/db");
const cloudinary = require("../config/cloudinary");

// ================= UPLOAD NEW GOOD WORK =================
exports.uploadGoodWork = async (req, res) => {
  try {
    const { name, dept, activity } = req.body;
    const uploader_id = req.user.id;

    if (!name || !dept || !activity) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let proof_url = null;
    if (req.file) {
      const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "goodworks" },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        stream.end(req.file.buffer);
      });
      proof_url = uploadResult.secure_url;
    }
    const sql = `
      INSERT INTO goodworks (name, dept, activity, proof_url, uploader_id, status)
      VALUES (?, ?, ?, ?, ?, 'pending')
   `;
    db.query(sql, [name, dept, activity, proof_url, uploader_id], (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Good work submitted successfully" });
    });
  } catch (err) {
    console.error("GoodWorks upload error:", err);
    res.status(500).json({ message: "Upload failed" });
  }
};

// ================= GET APPROVED GOOD WORKS =================
exports.getApprovedGoodWorks = (req, res) => {
  const sql = "SELECT * FROM goodworks WHERE status='approved' ORDER BY date DESC";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(result);
  });
};

// ================= ADMIN APPROVE/REJECT GOOD WORK =================
exports.handleGoodWorkAction = (req, res) => {
  const { id, action, reason } = req.body;

  if (!id || !action) return res.status(400).json({ message: "Invalid request" });

  // First, get uploader_id for points update
  const getUploaderSql = "SELECT uploader_id FROM goodworks WHERE id=?";
  db.query(getUploaderSql, [id], (err, result) => {
    if (err || result.length === 0) return res.status(404).json({ message: "Good work not found" });

    const uploader_id = result[0].uploader_id;

    const sql =
      action === "approve"
        ? `UPDATE goodworks SET status='approved', stars=20 WHERE id=?`
        : `UPDATE goodworks SET status='rejected', stars=0, rejection_reason=? WHERE id=?`;

    const values = action === "approve" ? [id] : [reason || "No reason", id];

    db.query(sql, values, (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });

      // ✅ Update points only if approved
      if (action === "approve") {
        const pointsSql = `
          UPDATE users
          SET points = points + 20,
              goodworks_approved = goodworks_approved + 1
          WHERE id = ?
        `;
        db.query(pointsSql, [uploader_id], (err3) => {
          if (err3) console.error("Error updating user points:", err3);
        });
      }

      res.json({ message: `Good work ${action}d successfully` });
    });
  });
};

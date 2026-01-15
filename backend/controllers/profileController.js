const db = require("../db"); // Your MySQL connection
const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");

// GET profile info for current user
exports.getProfile = async (req, res) => {
  const userId = req.user.id; // from auth middleware
  try {
    const [rows] = await db.execute(
      `SELECT id, name, email, dept, profilePic, created_at AS joinedDate, points, streak, user_rank
       FROM users WHERE id = ?`,
      [userId]
    );

    if (rows.length === 0) return res.status(404).json({ message: "User not found" });

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// UPDATE profile info
exports.updateProfile = async (req, res) => {
  const userId = req.user.id;
  const { name, email, dept, password } = req.body;
  let profilePic = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    const fields = [];
    const values = [];

    if (name) { fields.push("name = ?"); values.push(name); }
    if (email) { fields.push("email = ?"); values.push(email); }
    if (dept) { fields.push("dept = ?"); values.push(dept); }
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      fields.push("password = ?");
      values.push(hashed);
    }
    if (profilePic) { fields.push("profilePic = ?"); values.push(profilePic); }

    if (fields.length === 0) return res.status(400).json({ message: "No fields to update" });

    values.push(userId);
    const sql = `UPDATE users SET ${fields.join(", ")} WHERE id = ?`;
    await db.execute(sql, values);

    // Return updated user info
    const [rows] = await db.execute(
      `SELECT id, name, email, dept, profilePic, created_at AS joinedDate, points, streak, user_rank
       FROM users WHERE id = ?`,
      [userId]
    );

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const express = require("express");
const router = express.Router();
const db = require("../config/db");
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/multer");
const cloudinary = require("../config/cloudinary");

// ---------------- GET PROFILE ----------------
router.get("/", auth, (req, res) => {
  db.query(
    "SELECT id, name, email, dept, role, profilePic, points, streak, user_rank, bio FROM users WHERE id = ?",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result[0]);
    }
  );
});

// ---------------- UPDATE PROFILE ----------------
router.put("/update", auth, (req, res) => {
  const { name, dept, bio } = req.body;
  db.query(
    "UPDATE users SET name = ?, dept = ?, bio = ? WHERE id = ?",
    [name, dept, bio, req.user.id],
    (err) => {
      if (err) return res.status(500).json(err);

      // Log activity and award points
      db.query(
        "INSERT INTO activities (user_id, action, points) VALUES (?, ?, ?)",
        [req.user.id, "Updated profile info", 10]
      );

      // Update user points
      db.query(
        "UPDATE users SET points = points + 10 WHERE id = ?",
        [req.user.id]
      );

      res.json({ message: "Profile updated successfully" });
    }
  );
});

// ---------------- UPLOAD PROFILE PICTURE ----------------
router.post("/upload-photo", auth, upload.single("image"), async (req, res) => {
  try {
    const uploadResult = await cloudinary.uploader.upload(
      `data:image/jpeg;base64,${req.file.buffer.toString("base64")}`,
      { folder: "studyhub_profiles" }
    );

    db.query(
      "UPDATE users SET profilePic = ? WHERE id = ?",
      [uploadResult.secure_url, req.user.id],
      (err) => {
        if (err) return res.status(500).json(err);

        // Log activity and award points
        db.query(
          "INSERT INTO activities (user_id, action, points) VALUES (?, ?, ?)",
          [req.user.id, "Updated profile picture", 5]
        );

        db.query(
          "UPDATE users SET points = points + 5 WHERE id = ?",
          [req.user.id]
        );

        res.json({ profilePic: uploadResult.secure_url });
      }
    );
  } catch (err) {
    res.status(500).json({ message: "Image upload failed" });
  }
});

// ---------------- ADD TASK ----------------
router.post("/task", auth, (req, res) => {
  const { text, priority } = req.body;

  db.query(
    "INSERT INTO tasks (user_id, text, priority, points) VALUES (?, ?, ?, 25)",
    [req.user.id, text, priority || "medium"],
    (err, result) => {
      if (err) return res.status(500).json(err);

      // Log activity and award points
      db.query(
        "INSERT INTO activities (user_id, action, points) VALUES (?, ?, ?)",
        [req.user.id, `Added task: ${text}`, 25]
      );

      db.query(
        "UPDATE users SET points = points + 25 WHERE id = ?",
        [req.user.id]
      );

      res.json({ message: "Task added successfully" });
    }
  );
});

// ---------------- GET TASKS ----------------
router.get("/tasks", auth, (req, res) => {
  db.query(
    "SELECT * FROM tasks WHERE user_id = ? ORDER BY created_at DESC",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

// ---------------- TOGGLE TASK DONE ----------------
router.put("/task/:id/done", auth, (req, res) => {
  const taskId = req.params.id;
  db.query(
    "SELECT done, points FROM tasks WHERE id = ? AND user_id = ?",
    [taskId, req.user.id],
    (err, results) => {
      if (err || results.length === 0) return res.status(400).json({ message: "Task not found" });
      const task = results[0];
      const newDone = task.done ? 0 : 1;

      db.query(
        "UPDATE tasks SET done = ? WHERE id = ?",
        [newDone, taskId],
        (err) => {
          if (err) return res.status(500).json(err);

          // If marking done, award points; if undoing, remove points
          const pointsChange = newDone ? task.points : -task.points;
          db.query(
            "UPDATE users SET points = points + ? WHERE id = ?",
            [pointsChange, req.user.id]
          );

          // Log activity
          db.query(
            "INSERT INTO activities (user_id, action, points) VALUES (?, ?, ?)",
            [req.user.id, `${newDone ? "Completed" : "Unchecked"} task`, pointsChange]
          );

          res.json({ message: "Task updated" });
        }
      );
    }
  );
});

// ---------------- GET ACTIVITIES ----------------
router.get("/activities", auth, (req, res) => {
  db.query(
    "SELECT * FROM activities WHERE user_id = ? ORDER BY created_at DESC LIMIT 20",
    [req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
});

// ---------------- DELETE ACCOUNT ----------------
router.delete("/delete", auth, (req, res) => {
  db.query("DELETE FROM users WHERE id = ?", [req.user.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Account deleted successfully" });
  });
});

module.exports = router;

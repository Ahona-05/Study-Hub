const express = require("express");
const router = express.Router();
const db = require("../db");

// GET tasks for user
router.get("/:userId", async (req, res) => {
  try {
    const [tasks] = await db.query("SELECT * FROM tasks WHERE user_id = ?", [req.params.userId]);
    res.json(tasks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ADD task
router.post("/:userId", async (req, res) => {
  const { text, points, priority } = req.body;
  try {
    const [result] = await db.query(
      "INSERT INTO tasks (user_id, text, points, priority) VALUES (?, ?, ?, ?)",
      [req.params.userId, text, points, priority]
    );
    const [task] = await db.query("SELECT * FROM tasks WHERE id = ?", [result.insertId]);
    res.json(task[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// TOGGLE task done
router.patch("/toggle/:taskId", async (req, res) => {
  try {
    const [task] = await db.query("SELECT * FROM tasks WHERE id = ?", [req.params.taskId]);
    if (!task.length) return res.status(404).json({ message: "Task not found" });

    const done = task[0].done ? 0 : 1;
    await db.query("UPDATE tasks SET done=? WHERE id=?", [done, req.params.taskId]);
    res.json({ ...task[0], done });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// DELETE task
router.delete("/:taskId", async (req, res) => {
  try {
    await db.query("DELETE FROM tasks WHERE id=?", [req.params.taskId]);
    res.json({ message: "Task deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

const db = require("../config/db");

// give points ONLY to students
exports.givePoints = (userId, points, source, sourceId) => {
  // check role
  db.query(
    "SELECT role FROM users WHERE id = ?",
    [userId],
    (err, result) => {
      if (err) return;
      if (!result.length) return;

      if (result[0].role !== "student") return;

      // insert points
      db.query(
        "INSERT INTO user_points (user_id, points, source, source_id) VALUES (?,?,?,?)",
        [userId, points, source, sourceId]
      );
    }
  );
};

const db = require("../config/db");

// ================= GET ALL PENDING ITEMS =================
exports.getPendingItems = (req, res) => {
  try {
    // Notes
    const notesSql = `
      SELECT n.id, n.title, n.file_url, u.name AS uploader_name,
             'note' AS type, n.created_at
      FROM notes n
      JOIN users u ON n.uploader_id = u.id
      WHERE n.status='pending'
    `;

    // Helpdesk
    const helpSql = `
      SELECT h.id, h.content AS title, h.category, u.name AS user_name,
             'helpdesk' AS type, h.created_at
      FROM helpdesk h
      JOIN users u ON h.user_id = u.id
      WHERE h.status='pending'
    `;

    // Workshops
    const workshopsSql = `
      SELECT w.id, w.title, w.date, w.location, w.description, w.fee,
             u.name AS uploader_name, 'workshop' AS type, w.created_at
      FROM workshops w
      JOIN users u ON w.uploader_id = u.id
      WHERE w.status='pending'
    `;

    // Goodworks
    const goodworksSql = `
      SELECT g.id, g.activity AS title, g.name, g.dept, g.proof_url,
             'goodwork' AS type, g.date AS created_at, g.uploader_id
      FROM goodworks g
      WHERE g.status='pending'
    `;

    // Alumni Requests
    const alumniSql = `
      SELECT a.id, a.name AS title, a.dept, a.batch, a.email,
             'alumni' AS type, a.created_at
      FROM alumni_requests a
      WHERE a.status='pending'
    `;

    // Bright Students
    const brightSql = `
      SELECT b.id, b.student_name AS title, b.student_dept AS dept, b.achievement,
             b.nominated_by, 'brightstudent' AS type, b.created_at
      FROM bright_students b
      WHERE b.status='pending'
    `;

    // Execute queries one by one
    db.query(notesSql, (err, notes) => {
      if (err) return res.status(500).json({ message: err.message });

      db.query(helpSql, (err2, helps) => {
        if (err2) return res.status(500).json({ message: err2.message });

        db.query(workshopsSql, (err3, workshops) => {
          if (err3) return res.status(500).json({ message: err3.message });

          db.query(goodworksSql, (err4, goodworks) => {
            if (err4) return res.status(500).json({ message: err4.message });

            db.query(alumniSql, (err5, alumni) => {
              if (err5) return res.status(500).json({ message: err5.message });

              db.query(brightSql, (err6, brightStudents) => {
                if (err6) return res.status(500).json({ message: err6.message });

                const allPending = [
                  ...notes,
                  ...helps,
                  ...workshops,
                  ...goodworks,
                  ...alumni,
                  ...brightStudents, // include bright students
                ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

                res.json(allPending);
              });
            });
          });
        });
      });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ================= GET USERS WITH RECENT TASKS =================
exports.getUsersWithTasks = (req, res) => {
  const sqlUsers = `
    SELECT id, name, email, dept, role, points, streak, user_rank
    FROM users
  `;
  db.query(sqlUsers, (err, users) => {
    if (err) {
      console.error("Error fetching users:", err);
      return res.status(500).json({ message: "Error fetching users" });
    }

    if (!users || users.length === 0) return res.json([]);

    // For each user, fetch recent tasks
    const sqlTasks = `
      SELECT id, title, description, created_at
      FROM tasks
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT 5
    `;

    const usersWithTasksPromises = users.map(
      (user) =>
        new Promise((resolve) => {
          db.query(sqlTasks, [user.id], (err2, tasks) => {
            if (err2) {
              console.error(`Error fetching tasks for user ${user.id}:`, err2);
              resolve({ ...user, recentTasks: [] });
            } else {
              resolve({ ...user, recentTasks: tasks || [] });
            }
          });
        })
    );

    Promise.all(usersWithTasksPromises)
      .then((results) => res.json(results))
      .catch((err3) => {
        console.error("Promise.all error:", err3);
        res.status(500).json({ message: "Error fetching users tasks" });
      });
  });
};

// ================= APPROVE / REJECT ITEM =================
exports.handleAction = (req, res) => {
  const { item_id, type, action, reason } = req.body;

  let table, idColumn;
  switch (type) {
    case "note":
      table = "notes"; idColumn = "id"; break;
    case "helpdesk":
      table = "helpdesk"; idColumn = "id"; break;
    case "workshop":
      table = "workshops"; idColumn = "id"; break;
    case "goodwork":
      table = "goodworks"; idColumn = "id"; break;
    case "alumni":
      table = "alumni_requests"; idColumn = "id"; break;
    case "brightstudent": // NEW
      table = "bright_students"; idColumn = "id"; break;
    default:
      return res.status(400).json({ message: "Invalid type" });
  }

  const sql =
    action === "approve"
      ? `UPDATE ${table} SET status='approved', rejection_reason=NULL WHERE ${idColumn}=?`
      : `UPDATE ${table} SET status='rejected', rejection_reason=? WHERE ${idColumn}=?`;

  const values = action === "approve" ? [item_id] : [reason || "No reason", item_id];

  db.query(sql, values, (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: `Item ${action}d successfully` });
  });
};

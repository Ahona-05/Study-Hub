const db = require("../config/db");
const cloudinary = require("../config/cloudinary");

// ================= UPLOAD HELP DESK POST =================
exports.uploadPost = async (req, res) => {
  try {
    const { user_id, content, category } = req.body;
    if (!content || !category || !user_id)
      return res.status(400).json({ message: "All fields are required" });

    let image_url = null;
    if (req.file) {
      const streamUpload = (buffer) =>
        new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "helpdesk" },
            (error, result) => {
              if (result) resolve(result);
              else reject(error);
            }
          );
          stream.end(buffer);
        });
      const uploadResult = await streamUpload(req.file.buffer);
      image_url = uploadResult.secure_url;
    }

    const sql = `
      INSERT INTO helpdesk (user_id, content, category, image_url, status)
      VALUES (?, ?, ?, ?, 'pending')
    `;
    db.query(sql, [user_id, content, category, image_url], (err, result) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Helpdesk post submitted successfully", postId: result.insertId });
    });
  } catch (err) {
    console.error("Helpdesk Upload Error:", err);
    res.status(500).json({ message: "Server error during helpdesk post upload" });
  }
};

// ================= GET APPROVED POSTS =================
exports.getApprovedPosts = (req, res) => {
  const sql = `
    SELECT h.id, h.content, h.category, h.image_url, u.name AS user_name
    FROM helpdesk h
    JOIN users u ON u.id = h.user_id
    WHERE h.status='approved'
    ORDER BY h.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// ================= ADD COMMENT TO POST =================
exports.addComment = (req, res) => {
  const postId = req.params.id;
  const { user_id, content } = req.body;
  if (!content) return res.status(400).json({ message: "Comment cannot be empty" });

  const sql = `
    INSERT INTO helpdesk_comments (post_id, user_id, content)
    VALUES (?, ?, ?)
  `;
  db.query(sql, [postId, user_id, content], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });

    // ✅ Update points for the commenter
    const pointsSql = `
      UPDATE users
      SET points = points + 20,
          helpdesk_helped = helpdesk_helped + 1
      WHERE id = ?
    `;
    db.query(pointsSql, [user_id], (err2) => {
      if (err2) console.error("Error updating user points:", err2);
    });

    res.json({ message: "Comment added & points updated (+20)", commentId: result.insertId });
  });
};

// ================= GET COMMENTS FOR A POST =================
exports.getComments = (req, res) => {
  const postId = req.params.id;
  const sql = `
    SELECT c.id, c.content, u.name AS user_name
    FROM helpdesk_comments c
    JOIN users u ON u.id = c.user_id
    WHERE c.post_id = ?
    ORDER BY c.created_at ASC
  `;
  db.query(sql, [postId], (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

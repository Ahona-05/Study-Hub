const cloudinary = require("../config/cloudinary");
const db = require("../config/db");
const streamifier = require("streamifier");

// ================= UPLOAD NOTE =================
exports.uploadNote = async (req, res) => {
  try {
    const { title, description, course_name, level, term } = req.body;
    const uploader_id = req.user.id; // ✅ make sure uploader_id is saved

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    let resourceType = "raw";
    if (req.file.mimetype.startsWith("image/")) resourceType = "image";

    const originalName = req.file.originalname;
    const extension = originalName.split(".").pop();

    const uploadStream = cloudinary.uploader.upload_stream(
      {
        resource_type: resourceType,
        folder: "notes_uploads",
        use_filename: true,
        unique_filename: true,
        format: extension,
      },
      (error, result) => {
        if (error) return res.status(500).json({ message: error.message });

        const sql = `
          INSERT INTO notes 
          (title, description, course_name, level, term, file_url, uploader_id, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
        `;
        db.query(
          sql,
          [title, description, course_name, level, term, result.secure_url, uploader_id],
          (err) => {
            if (err) return res.status(500).json({ message: err.message });
            res.json({ message: "Uploaded successfully, admin pending approval" });
          }
        );
      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= APPROVE NOTE (ADMIN) =================
exports.approveNote = (req, res) => {
  const { noteId } = req.params;

  const getUploaderSql = "SELECT uploader_id FROM notes WHERE id = ?";
  db.query(getUploaderSql, [noteId], (err, result) => {
    if (err || result.length === 0)
      return res.status(404).json({ message: "Note not found" });

    const uploaderId = result[0].uploader_id;

    const approveSql = "UPDATE notes SET status='approved' WHERE id=?";
    db.query(approveSql, [noteId], (err2) => {
      if (err2) return res.status(500).json({ message: err2.message });

      // Add points + increment notes_approved
      const pointsSql = `
        UPDATE users
        SET points = points + 30,
            notes_approved = notes_approved + 1
        WHERE id = ?
      `;
      db.query(pointsSql, [uploaderId], (err3) => {
        if (err3) return res.status(500).json({ message: err3.message });

        res.json({ message: "Note approved & points added (+30)" });
      });
    });
  });
};

// ================= GET APPROVED NOTES (with uploader info) =================
exports.getNotes = (req, res) => {
  const { search } = req.query;

  let sql = `
    SELECT 
      n.id,
      n.title,
      n.description,
      n.course_name,
      n.level,
      n.term,
      n.file_url,
      n.created_at,
      u.name AS uploader_name,    -- ✅ uploader name
      u.email AS uploader_email   -- ✅ optional: email too
    FROM notes n
    JOIN users u ON n.uploader_id = u.id
    WHERE n.status = 'approved'
  `;
  const params = [];

  if (search) {
    sql += " AND n.title LIKE ?";
    params.push(`%${search}%`);
  }

  sql += " ORDER BY n.created_at DESC";

  db.query(sql, params, (err, results) => {
    if (err) {
      console.error("❌ DB fetch error:", err);
      return res.status(500).json({ message: err.message });
    }

    res.status(200).json(results); // ✅ now each note has uploader_name & uploader_email
  });
};

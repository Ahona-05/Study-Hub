const express = require("express");
const router = express.Router();
const notesController = require("../controllers/notesController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const upload = require("../middleware/multer");

// ================= USER ROUTES =================

// Upload note
router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  notesController.uploadNote
);

// Get approved notes
router.get("/", authMiddleware, notesController.getNotes);

// ================= ADMIN ROUTES =================

// Approve note (admin only)
router.put(
  "/approve/:noteId",
  authMiddleware,
  adminMiddleware,
  notesController.approveNote
);

module.exports = router;

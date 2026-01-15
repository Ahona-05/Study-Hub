const express = require("express");
const router = express.Router();
const helpdeskController = require("../controllers/helpdeskController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/multer");

// Upload post (authenticated)
router.post("/upload", authMiddleware, upload.single("image"), helpdeskController.uploadPost);

// Get approved posts
router.get("/approved", helpdeskController.getApprovedPosts);

// Add comment to post (authenticated)
router.post("/:id/comment", authMiddleware, helpdeskController.addComment);

// Get comments for a post
router.get("/:id/comments", helpdeskController.getComments);

module.exports = router;

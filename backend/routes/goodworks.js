const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminAuth = require("../middleware/adminMiddleware");
const upload = require("../middleware/multer");
const controller = require("../controllers/goodWorksController");

// User submits good work (with image)
router.post("/upload", authMiddleware, upload.single("proof"), controller.uploadGoodWork);

// Public approved feed
router.get("/approved", controller.getApprovedGoodWorks);

// Admin approve/reject
router.post("/action", adminAuth, controller.handleGoodWorkAction);

module.exports = router;

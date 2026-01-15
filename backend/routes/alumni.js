const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const adminAuth = require("../middleware/adminMiddleware");
const alumniController = require("../controllers/alumniController");

// User submits alumni request
router.post("/submit", authMiddleware, alumniController.submitRequest);

// Get approved alumni (public)
router.get("/approved", alumniController.getApprovedAlumni);

// Admin approves alumni request
router.post("/approve", adminAuth, alumniController.approveAlumni);

module.exports = router;

const express = require("express");
const router = express.Router();
const brightController = require("../controllers/brightStudentsController");
const authMiddleware = require("../middleware/authMiddleware"); // only logged-in users can nominate
const adminAuth = require("../middleware/adminMiddleware"); // only admin can approve

// Submit a nomination (faculty/alumni)
router.post("/nominate", authMiddleware, brightController.submitNomination);

// Get approved bright students
router.get("/approved", brightController.getApprovedBrightStudents);

// Admin approves/rejects nomination
router.post("/action", adminAuth, brightController.handleApproval);

module.exports = router;

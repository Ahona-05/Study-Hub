const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware"); // FIXED
const adminAuth = require("../middleware/adminMiddleware");
const workshopsController = require("../controllers/workshopcontroller");

// User publishes a new workshop/event
router.post("/upload", authMiddleware, workshopsController.uploadWorkshop);

// Admin fetches pending workshops/events
router.get("/pending", adminAuth, workshopsController.getPendingWorkshops);

// Admin approves/rejects a workshop/event
router.post("/action", adminAuth, workshopsController.handleAction);

// Get approved workshops/events for feed
router.get("/approved", workshopsController.getApprovedWorkshops);

module.exports = router;

const express = require("express");
const router = express.Router();
const adminController = require("../controllers/adminController");
const adminAuth = require("../middleware/adminMiddleware");

router.get("/pending", adminAuth, adminController.getPendingItems);
router.get("/users", adminAuth, adminController.getUsersWithTasks);
router.post("/action", adminAuth, adminController.handleAction);

module.exports = router;

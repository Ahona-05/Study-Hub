// backend/routes/risingstars.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/risingStarController");

// Public route: fetch rising stars
router.get("/", controller.getRisingStars);

module.exports = router;

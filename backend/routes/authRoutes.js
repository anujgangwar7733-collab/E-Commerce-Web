const express = require("express");
const router = express.Router();
const { registerUser, loginUser, getusers } = require("../controllers/authcontroller");
const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/user", protect, admin, getusers);

module.exports = router;

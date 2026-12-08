
const express = require("express");

const router = express.Router();

// Import Controller Functions
const {
    signup,
    login,
    getMe
} = require("../controllers/authController");

// Import Middleware
const { protect } = require("../middleware/authMiddleware");

// SIGNUP
router.post("/register", signup);

// LOGIN
router.post("/login", login);

// CURRENT USER PROFILE
router.get("/me", protect, getMe);

module.exports = router;

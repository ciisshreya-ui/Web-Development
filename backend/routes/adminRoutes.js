
const express = require("express");
const router = express.Router();

const { protect, adminOnly } = require("../middleware/authMiddleware");

// ADMIN ONLY API
router.get("/dashboard", protect, adminOnly, (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Admin Dashboard",
        admin: req.user
    });
});

module.exports = router;

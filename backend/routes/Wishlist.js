const express = require("express");
const router = express.Router();

const {
  getWishlist,
  addToWishlist,
  removeFromWishlist
} = require("../controllers/wishlistController");

const { protect } = require("../middleware/authMiddleware");

// Get Wishlist
router.get("/", protect, getWishlist);

// Add to Wishlist
router.post("/add", protect, addToWishlist);

// Remove from Wishlist
router.delete("/remove/:productId", protect, removeFromWishlist);

module.exports = router;
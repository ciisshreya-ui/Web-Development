const express = require("express");
const router = express.Router();

const {
  getCart,
  addToCart,
  removeFromCart,
  clearCart
} = require("../controllers/CartController");

const { protect } = require("../middleware/authMiddleware");

// Get Cart
router.get("/", protect, getCart);

// Add to Cart
router.post("/add", protect, addToCart);

// Remove from Cart
router.delete("/remove/:itemId", protect, removeFromCart);

// Clear Cart
router.delete("/clear", protect, clearCart);

module.exports = router;
const express = require("express");
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getOrderById
} = require("../controllers/OrderController");

const { protect } = require("../middleware/authMiddleware");

// Place new order
router.post("/", protect, createOrder);

// Get logged-in user's orders
router.get("/myorders", protect, getMyOrders);

// Get single order
router.get("/:id", protect, getOrderById);

module.exports = router;
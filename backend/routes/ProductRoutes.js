const express = require("express");
const router = express.Router();

const {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/ProductController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Get all products
router.get("/", getProducts);

// Get single product
router.get("/:id", getProductById);

// Add product (Admin only)
router.post("/", protect, adminOnly, addProduct);

// Update product (Admin only)
router.put("/:id", protect, adminOnly, updateProduct);

// Delete product (Admin only)
router.delete("/:id", protect, adminOnly, deleteProduct);

module.exports = router;
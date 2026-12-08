const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    originalPrice: {
      type: Number
    },
    category: {
      type: String,
      required: true
    },
    brand: {
      type: String,
      default: "Myntra"
    },
    image: {
      type: String,
      required: true
    },
    stock: {
      type: Number,
      default: 0
    },
    sizes: {
      type: [String],
      default: []
    },
    gender: {
      type: String,
      enum: ["Men", "Women", "Kids", "Unisex"],
      default: "Unisex"
    }
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    size: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      default: ""
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    quantity: {
      type: Number,
      required: true,
      min: 0,
      default: 0
    },

    color: {
      type: String,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

// Prevent duplicate products with the same name and size
productSchema.index(
  { name: 1, size: 1 },
  { unique: true }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
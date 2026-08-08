const express = require("express");

const router = express.Router();

const {
  createProduct,
  getProducts,
  getProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

// CREATE PRODUCT
router.post("/createproduct", createProduct);

// GET ALL PRODUCTS
router.get("/getproducts", getProducts);

// GET SINGLE PRODUCT
router.get("/getproduct/:id", getProduct);

// UPDATE PRODUCT
router.put("/updateproduct/:id", updateProduct);

// DELETE PRODUCT
router.delete("/deleteproduct/:id", deleteProduct);

module.exports = router;
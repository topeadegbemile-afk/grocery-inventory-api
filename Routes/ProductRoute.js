
const express = require('express');

const router = express.Router();

// Product controller
const {
    createProduct,
    updateProduct,
    getAllProducts,
    getProductById
} = require('../Controllers/ProductController');

// Authentication middleware
const { protect } = require('../Middleware/auth');

// Authorization middleware
const { authorize } = require('../Middleware/role');


// CREATE PRODUCT
router.post(
    '/createproduct',
    protect,
    authorize('superadmin', 'storekeeper'),
    createProduct
);


// GET ALL PRODUCTS
router.get(
    '/getproducts',
    protect,
    getAllProducts
);


// GET SINGLE PRODUCT
router.get(
    '/getproduct/:id',
    protect,
    getProductById
);


// UPDATE PRODUCT
router.put(
    '/updateproduct/:id',
    protect,
    authorize('superadmin', 'storekeeper'),
    updateProduct
);


module.exports = router;
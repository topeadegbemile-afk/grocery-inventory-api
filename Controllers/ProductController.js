const Product = require('../Models/Products');
const upload = require('../middleware/upload');
const sendEmail = require('../middleware/sendEmail');

// =====================================================
// CREATE PRODUCT
// =====================================================
exports.createProduct = async (req, res) => {
    upload.single('image')(req, res, async (err) => {

        // Check upload error
        if (err) {
            return res.status(400).json({
                message: 'Error uploading image',
                error: err.message
            });
        }

        try {
            // Get product data from request body
            const {
                name,
                size,
                description,
                price,
                quantity,
                color
            } = req.body;

            // Check required fields
            if (!name || !size || !description || !price || !quantity) {
                return res.status(400).json({
                    message: 'Please provide all required fields'
                });
            }

            // Check if image was uploaded
            if (!req.file) {
                return res.status(400).json({
                    message: 'Please provide an image'
                });
            }

            // Create product
            const product = new Product({
                name,
                size,
                description,
                price,
                quantity,
                color,
                image: req.file.path
            });

            // Save product to database
            await product.save();

            // =====================================================
            // SEND EMAIL TO ADMIN
            // =====================================================
            try {
                await sendEmail({
                    to: process.env.EMAIL_USER,
                    subject: 'New Product Created',
                    html: `
                        <h2>New Product Created</h2>

                        <p>A new product has been added to the inventory.</p>

                        <h3>Product Details</h3>

                        <p><strong>Name:</strong> ${product.name}</p>
                        <p><strong>Size:</strong> ${product.size}</p>
                        <p><strong>Description:</strong> ${product.description}</p>
                        <p><strong>Price:</strong> ₦${product.price}</p>
                        <p><strong>Quantity:</strong> ${product.quantity}</p>
                        <p><strong>Color:</strong> ${product.color || 'Not specified'}</p>

                        <p><strong>Product ID:</strong> ${product._id}</p>

                        <br>

                        <p>
                            This product was successfully added to your
                            grocery inventory system.
                        </p>
                    `
                });

                console.log('Admin notification email sent successfully');

            } catch (emailError) {
                console.error('Product created, but email failed:', emailError.message);
            }

            // Return success response
            return res.status(201).json({
                message: 'Product created successfully',
                product
            });

        } catch (error) {
            return res.status(500).json({
                message: 'Error creating product',
                error: error.message
            });
        }
    });
};

// =====================================================
// UPDATE PRODUCT
// =====================================================
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        // Get updated product data
        const {
            name,
            size,
            description,
            price,
            quantity,
            color
        } = req.body;

        // Update product
        const product = await Product.findByIdAndUpdate(
            id,
            {
                name,
                size,
                description,
                price,
                quantity,
                color
            },
            {
                new: true,
                runValidators: true
            }
        );

        // Check if product exists
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product updated successfully',
            product
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error updating product',
            error: error.message
        });
    }
};


// =====================================================
// GET PRODUCT BY ID
// =====================================================
exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        // Find product
        const product = await Product.findById(id);

        // Check if product exists
        if (!product) {
            return res.status(404).json({
                message: 'Product not found'
            });
        }

        return res.status(200).json({
            message: 'Product retrieved successfully',
            product
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving product',
            error: error.message
        });
    }
};


// =====================================================
// GET ALL PRODUCTS
// =====================================================
exports.getAllProducts = async (req, res) => {
    try {
        // Get all products
        const products = await Product.find();

        return res.status(200).json({
            message: 'Products retrieved successfully',
            products
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Error retrieving products',
            error: error.message
        });
    }
};
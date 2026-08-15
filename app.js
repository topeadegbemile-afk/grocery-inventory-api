<<<<<<< HEAD
const express = require('express');
const app = express();

const dotenv = require('dotenv');

dotenv.config(); // Load environment variables from .env file

// Middleware to parse JSON request bodies
app.use(express.json());

// Routes
const productRoute = require('./Routes/ProductRoute');
const userRoute = require('./Routes/UserRoute');

// Use routes
app.use('/products', productRoute);
app.use('/users', userRoute);

// Connect to MongoDB
const connectDB = require('./Config/databaseConfig');
connectDB();

// Start server
app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
});
=======
const express = require("express");

const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();


// Middleware
app.use(express.json());


// Routes
app.use("/api/products", productRoutes);
app.use("/api/users", userRoutes);


// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Grocery Inventory API is running"
  });
});


module.exports = app;
>>>>>>> 290e4c880cd8611a08879769956edb0f9631e4c7

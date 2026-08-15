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
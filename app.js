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
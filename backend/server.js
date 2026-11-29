const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const recipeRoutes = require("./routes/recipeRoutes");

dotenv.config();

const app = express()

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/recipes", recipeRoutes);

// Database connection
connectDB();

// Test route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to The Sunday Table API",
    status: "Server is running"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// ======================================
// Load Environment Variables
// ======================================

dotenv.config({
    path: "config.env"
});

console.log("Secret key loaded:", !!process.env.secret_key);

// ======================================
// Middleware
// ======================================

// Enable CORS for frontend requests
app.use(cors());

// Allows Express to read JSON data
// sent from Postman or Frontend
app.use(express.json());

// Serve static uploads
app.use("/uploads", express.static(uploadsDir));

// =======================================
// Routes
// =======================================

// Authentication Routes
const authRoute = require("./routes/auth.route");
app.use("/auth", authRoute);

// Profile Routes
const profileRoute = require("./routes/profile.route");
app.use("/", profileRoute);

// Task Routes
const taskRoute = require("./routes/task.route");
app.use("/tasks", taskRoute);

// =======================================
// Test Route
// =======================================

app.get("/", (req, res) => {
    res.json({
        msg: "Task Management API is running"
    });
});

// =======================================
// Error Handler
// =======================================

const errorHandler = require("./middlewares/errorHandler.middleware");
app.use(errorHandler);

// ========================================
// Connect To Database
// ========================================

mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
        console.log("Database connected");
    })
    .catch((err) => {
        console.log("Database connection error:", err);
    });

// =======================================
// Start Server
// =======================================

app.listen(
    process.env.PORT,
    () => {
        console.log(
            `Server running on port ${process.env.PORT}`
        );
    }
);